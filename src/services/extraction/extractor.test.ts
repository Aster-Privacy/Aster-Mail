//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the AGPLv3 as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// AGPLv3 for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { describe, it, expect, vi } from "vitest";

import {
  extract_email_details,
  extract_purchase_details,
  extract_shipping_details,
  is_purchase_email,
  is_shipping_email,
} from "./extractor";

describe("purchase order id accuracy", () => {
  it("does not read a plain word after order as an order number", () => {
    const result = extract_purchase_details(
      "Your Aster Privacy receipt",
      "Thanks for your order Download your invoice below. Total: $86.99.",
      "receipts@astermail.org",
      "Aster Privacy",
    );

    expect(result.order_id).toBeNull();
  });

  it("still reads a real order number", () => {
    const result = extract_purchase_details(
      "Your receipt",
      "Order #INV-90210 was placed. Total: $12.00.",
      "receipts@store.com",
      "Store",
    );

    expect(result.order_id).toBe("INV-90210");
  });

  it("reads a marketplace order number", () => {
    const result = extract_purchase_details(
      "Your order",
      "Order 112-1234567-1234567 confirmed. Total: $12.00.",
      "orders@store.com",
      "Store",
    );

    expect(result.order_id).toBe("112-1234567-1234567");
  });

  it("does not read a word after confirmation as a confirmation number", () => {
    const result = extract_purchase_details(
      "Your receipt",
      "Confirmation pending. Order #A1234 placed. Total: $12.00.",
      "receipts@store.com",
      "Store",
    );

    expect(result.confirmation_number).toBeNull();
  });
});

describe("purchase amount accuracy", () => {
  it("does not read the subtotal as the total", () => {
    const result = extract_purchase_details(
      "Purchase receipt",
      "Subtotal: $86.99\nDiscount: -$1.00\nTotal: $85.99",
      "receipts@astermail.org",
      "Aster Privacy",
    );

    expect(result.subtotal?.value).toBe(86.99);
    expect(result.discount?.value).toBe(1);
    expect(result.total?.value).toBe(85.99);
  });

  it("drops a discount that the total does not reflect", () => {
    const result = extract_purchase_details(
      "Purchase receipt",
      "Subtotal: $86.99\nMember savings: $1.00\nOrder total: $86.99",
      "receipts@astermail.org",
      "Aster Privacy",
    );

    expect(result.total?.value).toBe(86.99);
    expect(result.discount).toBeNull();
  });

  it("drops a breakdown whose parts exceed the total", () => {
    const result = extract_purchase_details(
      "Purchase receipt",
      "Subtotal: $500.00\nTax: $40.00\nTotal: $12.00",
      "receipts@store.com",
      "Store",
    );

    expect(result.total?.value).toBe(12);
    expect(result.subtotal).toBeNull();
    expect(result.tax).toBeNull();
  });

  it("keeps a breakdown that adds up", () => {
    const result = extract_purchase_details(
      "Purchase receipt",
      "Subtotal: $100.00\nShipping: $5.00\nTax: $8.00\nTotal: $113.00",
      "receipts@store.com",
      "Store",
    );

    expect(result.subtotal?.value).toBe(100);
    expect(result.shipping_cost?.value).toBe(5);
    expect(result.tax?.value).toBe(8);
    expect(result.total?.value).toBe(113);
  });

  it("reads a rupee total without turning it into dollars", () => {
    const result = extract_purchase_details(
      "Your subscription receipt",
      "Order #AS-4471\nTotal: ₹8,629.00",
      "receipts@astermail.org",
      "Aster Privacy",
    );

    expect(result.total?.currency).toBe("INR");
    expect(result.total?.value).toBe(8629);
    expect(result.total?.formatted).toBe("₹8,629.00");
  });

  it("keeps lakh grouping intact", () => {
    const result = extract_purchase_details(
      "Your receipt",
      "Order #AS-4471\nTotal: ₹1,00,000.00",
      "receipts@store.in",
      "Store",
    );

    expect(result.total?.value).toBe(100000);
  });

  it("uses the email currency for an amount written without a symbol", () => {
    const result = extract_purchase_details(
      "Your receipt",
      "Order #AS-4471\nSubtotal: ₹500.00\nTax: 90.00\nTotal: ₹590.00",
      "receipts@store.in",
      "Store",
    );

    expect(result.tax?.currency).toBe("INR");
  });

  it("reads a trailing currency code", () => {
    const result = extract_purchase_details(
      "Your receipt",
      "Order #AS-4471\nTotal: 42.00 EUR",
      "receipts@store.eu",
      "Store",
    );

    expect(result.total?.currency).toBe("EUR");
    expect(result.total?.value).toBe(42);
  });
});

describe("decimal comma amounts", () => {
  const invoice_text = [
    "Dear Customer,",
    "",
    "This is a notice that an invoice has been generated on 01/10/2026.",
    "",
    "Invoice #20261001",
    "Amount Due: 12,30€",
    "Due Date: 08/10/2026",
    "",
    "Invoice Items",
    "",
    "Web Hosting - Starter (example.pt) (01/10/2026 - 31/10/2026) 10,00€ *",
    "----------------------------------------------------------",
    "Sub Total: 10,00€",
    "23.00% Portugal: 2,30€",
    "Credit: 0,00€",
    "Total: 12,30€",
    "----------------------------------------------------------",
    "",
    "* Indicates a taxed item.",
    "",
    "You can login to our client area to view and pay the invoice.",
  ].join("\n");

  const invoice_html = [
    "<html><body>",
    "<p>Dear Customer,</p>",
    "<p>This is a notice that an invoice has been generated on 01/10/2026.</p>",
    "<p>Invoice #20261001<br>Amount Due: 12,30&euro;<br>Due Date: 08/10/2026</p>",
    "<p><strong>Invoice Items</strong></p>",
    "<p>Web Hosting - Starter (example.pt) (01/10/2026 - 31/10/2026) 10,00&euro; *<br>",
    "----------------------------------------------------------<br>",
    "Sub Total: 10,00&euro;<br>",
    "23.00% Portugal: 2,30&euro;<br>",
    "Credit: 0,00&euro;<br>",
    "Total: 12,30&euro;<br>",
    "----------------------------------------------------------</p>",
    "<p>* Indicates a taxed item.</p>",
    "</body></html>",
  ].join("\n");

  it.each([
    ["plain text", invoice_text, undefined],
    ["html", "", invoice_html],
  ])("reads a hosting invoice written in %s", (_label, text, html) => {
    const result = extract_email_details(
      "Customer Invoice",
      text,
      html,
      "billing@hosting.example.pt",
      "Hosting",
    );
    const purchase = result.purchase;

    expect(purchase?.subtotal?.value).toBe(10);
    expect(purchase?.total?.value).toBe(12.3);
    expect(purchase?.total?.currency).toBe("EUR");
    expect(purchase?.total?.formatted).toBe("€12.30");
  });

  it.each([
    ["Total: 12,30€", 12.3],
    ["Total: €0,5", 0.5],
    ["Total: 12,30 EUR.", 12.3],
    ["Total: 1.234,56 €", 1234.56],
    ["Total: €12.345.678,90", 12345678.9],
    ["Total: 1\u00a0234,56 €", 1234.56],
    ["Total: $1,234.56", 1234.56],
    ["Total: $1,234", 1234],
    ["Total: $1,234,567", 1234567],
    ["Total: $12.30", 12.3],
    ["Total: ₹1,00,000.00", 100000],
    ["Total: $1.234", 1234],
  ])("reads %s as %d", (body, expected) => {
    const result = extract_purchase_details(
      "Your receipt",
      `Order #AS-4471\n${body}`,
      "receipts@store.com",
      "Store",
    );

    expect(result.total?.value).toBe(expected);
  });

  it.each([
    ["digits and commas", "1,".repeat(100000)],
    ["digits and dots", "1.".repeat(100000)],
    ["dotted groups", "1.234".repeat(40000)],
    ["mixed separators", "12,3.4".repeat(40000)],
    ["dotted groups before a comma", `${"1.234".repeat(40000)},`],
    ["thousands groups", `1${".234".repeat(40000)}`],
    ["spaced thousands groups", `1${"\u00a0234".repeat(40000)}`],
    ["repeated labels", "1.234.567\nTotal: ".repeat(20000)],
  ])("reads an amount among %s quickly", (_label, noise) => {
    const started = performance.now();

    extract_purchase_details(
      "Your receipt",
      `Total: ${noise}\nSubtotal: €${noise}\n${noise}\n23% VAT: ${noise}`,
      "receipts@store.com",
      "Store",
    );

    expect(performance.now() - started).toBeLessThan(1000);
  });
});

describe("decimal comma amounts without lookbehind support", () => {
  it("loads and keeps reading amounts", async () => {
    const native = globalThis.RegExp;
    const without_lookbehind = new Proxy(native, {
      construct(target, args: [string | RegExp, string?]) {
        if (String(args[0]).includes("(?<")) {
          throw new SyntaxError("Invalid regular expression: invalid group");
        }

        return Reflect.construct(target, args);
      },
    });

    vi.stubGlobal("RegExp", without_lookbehind);
    vi.resetModules();

    try {
      const legacy = await import("./extractor");
      const read_total = (body: string) =>
        legacy.extract_purchase_details(
          "Your receipt",
          `Order #AS-4471
${body}`,
          "receipts@store.com",
          "Store",
        ).total?.value;

      expect(read_total("Total: 12,30€")).toBe(12.3);
      expect(read_total("Total: $1,234.56")).toBe(1234.56);
      expect(read_total("Total: $12.30")).toBe(12.3);
    } finally {
      vi.unstubAllGlobals();
      vi.resetModules();
    }
  });
});

describe("purchase receipt link", () => {
  it("keeps a processor receipt link from the forwarded body", () => {
    const result = extract_purchase_details(
      "Fwd: Your receipt from Acme Co",
      "Receipt from Acme Co\nReceipt #42-0001\nAmount paid $5.00\nhttps://pay.stripe.com/receipts/payment/CAcaFwoVYWNjdF8xdGdqeGpkcTZ0a3J2d2N3\n",
      "receipts@stripe.com",
      "Stripe",
    );

    expect(result.receipt_url).toBe(
      "https://pay.stripe.com/receipts/payment/CAcaFwoVYWNjdF8xdGdqeGpkcTZ0a3J2d2N3",
    );
  });

  it("accepts a view receipt link only on the sender domain", () => {
    const html =
      '<p>Thanks</p><a href="https://track.example-ads.net/r?u=1">View receipt</a><a href="https://shop.acme.com/orders/88/receipt?token=abc">View your receipt</a>';
    const result = extract_purchase_details(
      "Your receipt from Acme Co",
      "Receipt from Acme Co\nReceipt #42-0001\nAmount paid $5.00",
      "orders@acme.com",
      "Acme Co",
      html,
    );

    expect(result.receipt_url).toBe(
      "https://shop.acme.com/orders/88/receipt?token=abc",
    );
  });

  it("rejects links that are not https or carry credentials", () => {
    const html =
      '<a href="http://acme.com/receipt/1">View receipt</a><a href="https://user:pw@acme.com/receipt/2">View receipt</a><a href="javascript:alert(1)">View receipt</a>';
    const result = extract_purchase_details(
      "Your receipt from Acme Co",
      "Receipt from Acme Co\nReceipt #42-0001\nAmount paid $5.00",
      "orders@acme.com",
      "Acme Co",
      html,
    );

    expect(result.receipt_url).toBeNull();
  });
});

describe("purchase payment method", () => {
  const cases: Array<[string, string]> = [
    ["Your payment method is: PayPal", "PayPal"],
    ["Payment method: Visa", "Visa"],
    ["Payment method was Visa ending 1234", "Visa ending 1234"],
    ["Payment method used: Amex", "Amex"],
    ["Paid with Apple Pay", "Apple Pay"],
    ["Paid with Visa.", "Visa"],
    ["Charged to Mastercard •••• 4242", "Mastercard •••• 4242"],
    ["Payment method\nVisa ending 1234", "Visa ending 1234"],
    ["Paid with Isracard", "Isracard"],
    ["Your payment method is:\nPayPal", "PayPal"],
  ];

  it.each(cases)("reads %j as %j", (line, expected) => {
    const result = extract_purchase_details(
      "Your receipt",
      `${line}\nTotal: $12.00`,
      "receipts@store.com",
      "Store",
    );

    expect(result.payment_method).toBe(expected);
  });

  it("reads nothing when the label has no value", () => {
    const result = extract_purchase_details(
      "Your receipt",
      "Total: $12.00\nPayment method is:",
      "receipts@store.com",
      "Store",
    );

    expect(result.payment_method).toBeNull();
  });

  const long_inputs: Array<[string, string]> = [
    ["colons after the label", `Paid with${" :".repeat(75000)}`],
    ["repeated labels", "payment method is ".repeat(10000)],
    ["trailing punctuation", `Paid with Visa${". ".repeat(75000)}`],
  ];

  it.each(long_inputs)("reads %s quickly", (_label, text) => {
    const started = performance.now();

    extract_purchase_details(
      "Your receipt",
      `Total: $12.00\n${text}`,
      "receipts@store.com",
      "Store",
    );

    expect(performance.now() - started).toBeLessThan(1000);
  });
});

describe("is_purchase_email precision", () => {
  it("ignores prose that merely mentions an order", () => {
    expect(
      is_purchase_email(
        "In order to continue",
        "In order to download the report, sign in. You purchased nothing.",
      ),
    ).toBe(false);
  });

  it("still detects a real receipt", () => {
    expect(
      is_purchase_email(
        "Your receipt from Aster Privacy",
        "Thank you for your order. Order #AS-4471. Total: $86.99.",
      ),
    ).toBe(true);
  });
});

describe("extract_shipping_details tracking accuracy", () => {
  it("reads a UPS 1Z tracking number regardless of surrounding numbers", () => {
    const result = extract_shipping_details(
      "Your UPS package has shipped",
      "Order 8005551234567 total $129.00. Tracking number: 1Z999AA10123456784. It is on its way.",
      undefined,
      "pkginfo@ups.com",
    );

    expect(result.carrier).toBe("ups");
    expect(result.tracking_number).toBe("1Z999AA10123456784");
  });

  it("reads the Amazon TBA number and does not flip carrier to a bare number", () => {
    const result = extract_shipping_details(
      "Shipped: Your Amazon.com order",
      "Arriving tomorrow. Order #112-1234567-1234567. Tracking ID TBA303194762541. Total 500000000000.",
      undefined,
      "shipment-tracking@amazon.com",
    );

    expect(result.carrier).toBe("amazon");
    expect(result.tracking_number).toBe("TBA303194762541");
  });

  it("mines the tracking number out of the tracking url", () => {
    const result = extract_shipping_details(
      "USPS shipment update",
      'Track it: <a href="https://tools.usps.com/go/TrackConfirmAction?tLabels=9400111899223817171718">here</a>. Reference 12345678901234.',
      '<a href="https://tools.usps.com/go/TrackConfirmAction?tLabels=9400111899223817171718">here</a>',
      "no-reply@usps.com",
    );

    expect(result.carrier).toBe("usps");
    expect(result.tracking_number).toBe("9400111899223817171718");
  });

  it("does not treat a bare order number as a FedEx tracking number without context", () => {
    const result = extract_shipping_details(
      "Your order confirmation",
      "Thanks for your order 481516234200. Your total is $42.00.",
      undefined,
      "orders@fedex.com",
    );

    expect(result.tracking_number).toBeNull();
  });

  it("uses a bare FedEx number only inside a tracking context", () => {
    const result = extract_shipping_details(
      "FedEx shipment",
      "Your tracking number is 770123456789 and it left the facility.",
      undefined,
      "tracking@fedex.com",
    );

    expect(result.carrier).toBe("fedex");
    expect(result.tracking_number).toBe("770123456789");
  });
});

describe("extract_shipping_details tracking link", () => {
  const step_tracker_image =
    '<img src="https://images.example.com/outbound/steptracker-checkmark.png" alt="Completed">';

  it("takes the tracking link instead of an image whose address mentions tracking", () => {
    const html = `<div>${step_tracker_image}</div><p>Your package was dispatched!</p><a href="https://www.example.com/progress-tracker/package?orderId=1&amp;packageIndex=0">Track package</a>`;
    const result = extract_shipping_details(
      "Dispatched: your order",
      "Your package was dispatched! Track package",
      html,
      "shipment-tracking@amazon.com",
    );

    expect(result.tracking_url).toBe(
      "https://www.example.com/progress-tracker/package?orderId=1&packageIndex=0",
    );
  });

  it("never offers an image address as the tracking link", () => {
    const html = `<div>${step_tracker_image}</div><p>Your package was dispatched!</p><a href="https://www.example.com/your-orders">Your Orders</a>`;
    const result = extract_shipping_details(
      "Dispatched: your order",
      "Your package was dispatched! Your Orders",
      html,
      "shipment-tracking@amazon.com",
    );

    expect(result.tracking_url).toBeNull();
  });

  it("still finds a tracking address written in plain text", () => {
    const result = extract_shipping_details(
      "Your order has shipped",
      "Follow it at https://carrier.example.com/track?id=ABC12345 until it arrives.",
      undefined,
      "orders@shop.example.com",
    );

    expect(result.tracking_url).toBe(
      "https://carrier.example.com/track?id=ABC12345",
    );
  });
});

describe("detect_shipping_status via extract_shipping_details", () => {
  it("does not report delivered for a future delivery", () => {
    const result = extract_shipping_details(
      "Your package is on the way",
      "Your order will be delivered on Tuesday. Estimated delivery: Tuesday, March 5.",
      undefined,
      "ship@ups.com",
    );

    expect(result.status).not.toBe("delivered");
  });

  it("reports delivered when the subject says delivered", () => {
    const result = extract_shipping_details(
      "Delivered: your Amazon package",
      "Your package was delivered to the front door.",
      undefined,
      "shipment-tracking@amazon.com",
    );

    expect(result.status).toBe("delivered");
  });

  it("reports out_for_delivery ahead of any delivered keyword", () => {
    const result = extract_shipping_details(
      "Out for delivery",
      "Your package is out for delivery and will be delivered today.",
      undefined,
      "ship@fedex.com",
    );

    expect(result.status).toBe("out_for_delivery");
  });

  it("reports label_created ahead of the broad shipped keyword", () => {
    const result = extract_shipping_details(
      "Shipping label created",
      "A shipping label was created and your item will be shipped soon.",
      undefined,
      "orders@example.com",
    );

    expect(result.status).toBe("label_created");
  });
});

describe("carrier name matching", () => {
  it("does not read a carrier out of an unrelated word", () => {
    const result = extract_shipping_details(
      "Your subscription groups were updated",
      "We reorganized your groups and backups this week.",
      undefined,
      "no-reply@example.com",
    );

    expect(result.carrier).not.toBe("ups");
  });

  it("still matches a real carrier mention on a word boundary", () => {
    const result = extract_shipping_details(
      "Shipment update",
      "Your parcel was handed to UPS for delivery.",
      undefined,
      "no-reply@example.com",
    );

    expect(result.carrier).toBe("ups");
  });
});

describe("purchase item parsing", () => {
  it("keeps an item name that starts with a digit", () => {
    const result = extract_purchase_details(
      "Your receipt",
      "Order #ABC-12345.\n3M Command Strips (Qty:2) $12.00\nOrder total: $24.00.",
      "receipts@store.com",
      "Store Receipts",
    );

    const item = result.items[0];

    expect(item.name).toBe("3M Command Strips");
    expect(item.quantity).toBe(2);
  });

  it("formats a non-USD item total with the right symbol", () => {
    const result = extract_purchase_details(
      "Ihre Rechnung",
      "Bestellung #DE-98765. 2 x Kaffeebecher - €8.50. Gesamt: €17.00.",
      "rechnung@shop.de",
      "Shop Rechnung",
    );

    const item = result.items[0];

    expect(item.total_price?.formatted).toBe("€17.00");
  });

  it("strips only trailing role words from the merchant name", () => {
    const result = extract_purchase_details(
      "Your receipt",
      "Order #ABC-12345. Total: $24.00.",
      "receipts@shippingsupplies.com",
      "Shipping Supplies Inc Order",
    );

    expect(result.merchant_name).toBe("Shipping Supplies Inc");
  });

  it("reads the merchant from a forwarded processor receipt", () => {
    const body = [
      "Great thanks",
      "",
      "From: receipts+acct_1TGjxJDQ6TkRvWcw@stripe.com",
      "Date: Oct 15, 2026, 3:49 AM",
      "Subject: Your Aster Privacy receipt [#1856-2392]",
      "To: hello@astermail.org",
      "",
      "Receipt from Aster Privacy",
      "Receipt #1856-2392",
      "Amount paid $11.62",
      "Date paid October 15, 2026 at 4:48:27 AM EDT",
      "Summary",
      "Domain getstellar.org (1 year) × 1 $11.62",
      "Amount paid $11.62",
    ].join("\n");
    const result = extract_purchase_details(
      "Fwd: Your Aster Privacy receipt [#1856-2392]",
      body,
      "jkatt747gmail.com@astermail.org",
      "JKatt",
    );

    expect(result.merchant_name).toBe("Aster Privacy");
    expect(result.order_id).toBe("1856-2392");
    expect(result.total?.formatted).toBe("$11.62");
    expect(result.items.map((item) => item.name)).toEqual([
      "Domain getstellar.org (1 year)",
    ]);
    expect(result.document_kind).toBe("receipt");
    expect(result.merchant_source).toBe(
      "receipts+acct_1tgjxjdq6tkrvwcw@stripe.com",
    );
    expect(result.order_date).toBe("October 15, 2026");
    expect(result.raw_signals).toContain(
      "forwarded_from:receipts+acct_1tgjxjdq6tkrvwcw@stripe.com",
    );
  });

  it("never names a payment processor as the merchant", () => {
    const result = extract_purchase_details(
      "Your receipt from Acme Co",
      "Receipt from Acme Co\nReceipt #42-0001\nAmount paid $5.00",
      "receipts@stripe.com",
      "Stripe",
    );

    expect(result.merchant_name).toBe("Acme Co");
    expect(result.document_kind).toBe("receipt");
    expect(result.merchant_source).toBe("receipts@stripe.com");
  });

  it("uses the sender domain when a processor mail names no merchant", () => {
    const result = extract_purchase_details(
      "Payment received",
      "Order #77-1234. Total: $9.00.",
      "noreply@paddle.com",
      "Paddle",
    );

    expect(result.merchant_name).toBe("Paddle");
    expect(result.order_id).toBe("77-1234");
  });

  it("keeps the direct sender as merchant for an ordinary order mail", () => {
    const result = extract_purchase_details(
      "Order confirmation",
      "Thanks for your order. Order #ORD-555. Total: $12.00.",
      "orders@northwindtraders.com",
      "Northwind Traders",
    );

    expect(result.merchant_name).toBe("Northwind Traders");
    expect(result.document_kind).toBe("order");
    expect(result.merchant_source).toBe("orders@northwindtraders.com");
  });
});

describe("is_shipping_email precision", () => {
  it("ignores mail that mentions tracking and delivery in passing", () => {
    const subject = "Update on your support request";
    const body =
      "We are tracking the bug you reported, and the fix was delivered in version 2.3.";

    expect(is_shipping_email(subject, body)).toBe(false);
    expect(
      extract_email_details(subject, body, undefined, "me@example.com", "Me")
        .has_shipping_details,
    ).toBe(false);
  });

  it("ignores release notes that shipped and delivered features", () => {
    expect(
      is_shipping_email(
        "What's new in October",
        "We shipped dark mode and delivered the new editor you asked for.",
      ),
    ).toBe(false);
  });

  it("still detects a shipment", () => {
    expect(
      is_shipping_email(
        "Your order has shipped",
        "Tracking number: 1Z999AA10123456784. Estimated delivery: Friday.",
      ),
    ).toBe(true);
    expect(
      is_shipping_email(
        "Delivered",
        "Your package was delivered. Tracking # 9400100000000000000000",
      ),
    ).toBe(true);
    expect(
      is_shipping_email(
        "Out for delivery",
        "Your package is out for delivery and arriving today.",
      ),
    ).toBe(true);
  });
});

describe("is_shipping_email on security and privacy wording", () => {
  it.each([
    "Messages are encrypted in transit and tracking pixels are blocked.",
    "The server did deliver the envelope. Mail is protected in transit. Blocked tracking pixels.",
    "Scheduled mail is only released at delivery time and was delivered to every recipient; data in transit.",
  ])("ignores %s", (body) => {
    expect(is_shipping_email("Re: Code review notes", body)).toBe(false);
  });

  it("ignores a privacy newsletter", () => {
    const subject = "Our privacy report for October";
    const body =
      "Every message is encrypted at rest and in transit, with TLS used for in transit encryption between servers. " +
      "Tracking protection now strips tracking pixels and link tracking from incoming mail, and blocked trackers are listed per message. " +
      "This report was delivered to every subscriber, and your order history stays private.";

    expect(is_shipping_email(subject, body)).toBe(false);
    expect(
      extract_email_details(
        subject,
        body,
        undefined,
        "news@example.com",
        "News",
      ).has_shipping_details,
    ).toBe(false);
  });

  it("ignores a security review reply", () => {
    expect(
      is_shipping_email(
        "Re: Review of the scheduled sending flow",
        "Data is secured in transit, but the queued copy was delivered to the server in plain form. " +
          "Tracking prevention does not cover this path.",
      ),
    ).toBe(false);
  });
});

describe("is_shipping_email on carrier and shop notices", () => {
  it.each([
    [
      "UPS Update: Package Scheduled for Delivery Tomorrow",
      "Your package is in transit. Tracking Number: 1Z999AA10123456784. Estimated delivery: Friday.",
    ],
    [
      "USPS Tracking update",
      "Your item is in transit to the next facility. USPS Tracking 9400100000000000000000.",
    ],
    [
      "Your DHL shipment is on its way",
      "Shipment in transit. Track your parcel with tracking ID JD014600006281230000.",
    ],
    [
      "FedEx shipment update",
      "Your shipment is in transit and was handed to the destination hub. Tracking: 771234567890.",
    ],
    [
      "Your Amazon order has shipped",
      "Arriving tomorrow. Track package TBA123456789012.",
    ],
    [
      "Your order is on the way",
      "Good news! Your order has shipped and is now in transit with Royal Mail. Tracking: RM123456785GB.",
    ],
    [
      "In transit",
      "In transit: your order 4821 left our warehouse. We are tracking it for you.",
    ],
    [
      "Delivered: your parcel",
      "Your parcel was delivered at 14:02. Tracking # CP123456789PT.",
    ],
  ])("detects %s", (subject, body) => {
    expect(is_shipping_email(subject, body)).toBe(true);
  });
});

describe("anchor scanning on hostile markup", () => {
  const body = "Receipt from Acme Co\nReceipt #42-0001\nAmount paid $5.00";
  const receipt_link =
    '<a href="https://shop.acme.com/orders/88/receipt">View your <b>receipt</b></a>';
  const hostile: Array<[string, string]> = [
    ["unclosed anchors", "<a ".repeat(330000)],
    ["anchors with no tag end", '<a x="'.repeat(160000)],
    [
      "anchors with no closing tag",
      '<a href="https://x.example/">'.repeat(30000),
    ],
    ["href with no tag end", '<a href="https://x.example/"'.repeat(30000)],
    ["unquoted hrefs", "<a href=x ".repeat(100000)],
  ];

  it.each(hostile)("extracts from %s quickly", (_label, html) => {
    const started = performance.now();

    extract_purchase_details(
      "Your receipt from Acme Co",
      body,
      "orders@acme.com",
      "Acme Co",
      html,
    );
    extract_shipping_details(
      "Your order has shipped",
      "Shipped",
      html,
      "orders@acme.com",
    );

    expect(performance.now() - started).toBeLessThan(1000);
  });

  it("still reads a receipt link whose text holds markup", () => {
    const result = extract_purchase_details(
      "Your receipt from Acme Co",
      body,
      "orders@acme.com",
      "Acme Co",
      `<a ${receipt_link}`,
    );

    expect(result.receipt_url).toBe("https://shop.acme.com/orders/88/receipt");
  });

  it("does not treat other tags that start with a as links", () => {
    const result = extract_shipping_details(
      "Your order has shipped",
      "Shipped",
      '<abbr href="https://carrier.example.com/track?id=1">x</abbr>',
      "orders@shop.example.com",
    );

    expect(result.tracking_url).toBeNull();
  });

  it("reads a tracking link from a quoted href after other attributes", () => {
    const result = extract_shipping_details(
      "Your order has shipped",
      "Shipped",
      '<a class="btn" data-x="1" href="https://carrier.example.com/track?id=1&amp;b=2">Track</a>',
      "orders@shop.example.com",
    );

    expect(result.tracking_url).toBe(
      "https://carrier.example.com/track?id=1&b=2",
    );
  });
});

describe("item parsing on hostile bodies", () => {
  const order_head = "Thank you for your order\nOrder #12345\nTotal: $10.00\n";
  const hostile: Array<[string, string]> = [
    ["a long digit run", "1".repeat(60000)],
    ["a quantity before a long run of spaces", "1 x " + " ".repeat(60000)],
    ["a long run of spaces", " ".repeat(60000)],
    ["an item label before a long run of spaces", "Item: " + " ".repeat(60000)],
    ["a long run of blank lines", "1 x a" + " \n".repeat(30000)],
    ["repeated quantity fragments", "1 x a - $".repeat(6000)],
    ["repeated qty labels", "a (Qty: 1) :".repeat(5000)],
  ];

  it.each(hostile)("extracts from %s quickly", (_label, filler) => {
    const started = performance.now();

    extract_email_details(
      "Your order",
      order_head + filler,
      undefined,
      "orders@shop.example.com",
      "Shop",
    );

    expect(performance.now() - started).toBeLessThan(1000);
  });

  it("reads a quantity that follows other text", () => {
    const result = extract_purchase_details(
      "Your receipt",
      "Order #ABC-12345.\nRef 2 x Kaffeebecher - €8.50\nGesamt: €17.00.",
      "receipts@store.com",
      "Store Receipts",
    );

    expect(result.items.map((item) => [item.name, item.quantity])).toEqual([
      ["Kaffeebecher", 2],
    ]);
  });

  it("reads items spread across lines with extra spacing", () => {
    const result = extract_purchase_details(
      "Your receipt",
      "Order #ABC-12345.\r\n3M  Command\tStrips\r\n\r\n   (Qty: 2)\r\n  $12.00\r\nWalnut board × 1  $64.00\r\n",
      "receipts@store.com",
      "Store Receipts",
    );

    expect(
      result.items.map((item) => [
        item.name,
        item.quantity,
        item.unit_price?.value,
      ]),
    ).toEqual([
      ["3M Command Strips", 2, 12],
      ["Walnut board", 1, 64],
    ]);
  });
});

describe("tracking parsing on hostile bodies", () => {
  it("reads a shipping body with a long run of spaces quickly", () => {
    const started = performance.now();

    extract_shipping_details(
      "Your order has shipped",
      "Your order has shipped.\ntracking #" + " ".repeat(60000),
      undefined,
      "ship@shop.example.com",
    );

    expect(performance.now() - started).toBeLessThan(1000);
  });

  it("reads a tracking number after a colon and extra spacing", () => {
    const result = extract_shipping_details(
      "Your order has shipped",
      "Your order has shipped.\nTracking number  :  ZX81234567QA\n",
      undefined,
      "ship@shop.example.com",
    );

    expect(result.tracking_number).toBe("ZX81234567QA");
  });
});

describe("field parsing on hostile bodies", () => {
  const order_head = "Thank you for your order\nOrder #12345\nTotal: $10.00\n";
  const spaces = " ".repeat(60000);
  const hostile: Array<[string, string, string, string]> = [
    ["a promo label", "Your order", order_head + "promo" + spaces, "Shop"],
    ["a total label", "Your order", order_head + "total" + spaces, "Shop"],
    [
      "an order number label",
      "Your order",
      order_head + "order #" + spaces,
      "Shop",
    ],
    [
      "a receipt number label",
      "Your order",
      order_head + "receipt #" + spaces,
      "Shop",
    ],
    [
      "a delivery date",
      "Your order has shipped",
      "Your order has shipped.\narriving " + "a".repeat(60000),
      "Shop",
    ],
    ["a reply prefix", "re:" + spaces, order_head, "Shop"],
    [
      "a sender name",
      "Your order",
      order_head,
      "Shop" + " order".repeat(10000),
    ],
    [
      "a forwarded header",
      "Fwd: receipt",
      order_head + "From: " + spaces,
      "Shop",
    ],
  ];

  it.each(hostile)(
    "extracts after %s quickly",
    (_label, subject, body, name) => {
      const started = performance.now();

      extract_email_details(
        subject,
        body,
        undefined,
        "orders@shop.example.com",
        name,
      );

      expect(performance.now() - started).toBeLessThan(1000);
    },
  );

  it("strips notification words from the sender name", () => {
    const result = extract_purchase_details(
      "Your receipt",
      "Thank you for your order\nOrder #12345\nTotal: $26.00",
      "orders@acme.example.com",
      "Acme Shipping Notifications",
    );

    expect(result.merchant_name).toBe("Acme");
  });

  it("reads the original sender of a forwarded receipt", () => {
    const result = extract_purchase_details(
      "Fwd: Your receipt",
      "---------- Forwarded message ---------\nFrom: Walnut  Goods <orders@walnut.example.com>\nDate: Mon, 6 Oct 2026\nSubject: Your Walnut order #A1B2C3\nTo: me\n\nThank you for your order\nOrder #A1B2C3\nPromo code applied: -$5.00\nTotal: $45.00",
      "me@aster.example",
      "Me",
    );

    expect(result.merchant_source).toBe("orders@walnut.example.com");
    expect(result.order_id).toBe("A1B2C3");
    expect(result.discount?.value).toBe(5);
    expect(result.total?.value).toBe(45);
  });
});

describe("verification code", () => {
  it("finds the code in a sign-in email", () => {
    const result = extract_email_details(
      "Your sign-in code",
      "Use 482913 to finish signing in. It expires in 10 minutes.",
      undefined,
      "no-reply@service.example",
      "Service",
    );

    expect(result.verification_code).toBe("482913");
  });

  it("finds the code in an HTML-only email", () => {
    const result = extract_email_details(
      "Verify your email",
      "",
      "<table><tr><td><p>Your verification code is</p><p style='font-size:32px'><b>739204</b></p><p>This code expires in 15 minutes.</p></td></tr></table>",
      "verify@service.example",
      "Service",
    );

    expect(result.verification_code).toBe("739204");
  });

  it("ignores a code in quoted history", () => {
    const result = extract_email_details(
      "Re: lunch",
      "Sounds good, see you Friday.\n\nOn Mon, Dec 1, 2026, Sam wrote:\n> Your verification code is 482913",
      undefined,
      "sam@example.com",
      "Sam",
    );

    expect(result.verification_code).toBeNull();
  });

  it("returns nothing for ordinary mail", () => {
    const result = extract_email_details(
      "Order 112-1234567-1234567 shipped",
      "Your package is on the way. Total: $12.00.",
      undefined,
      "orders@store.com",
      "Store",
    );

    expect(result.verification_code).toBeNull();
  });

  it("ignores a code a person mentions in everyday mail", () => {
    const result = extract_email_details(
      "Friday visit",
      "Hi! The gate code is 4821 and your code for the lockbox is 7390. See you soon.",
      undefined,
      "sam@example.com",
      "Sam",
    );

    expect(result.verification_code).toBeNull();
  });

  it("finds the code from a person when the subject is about the code", () => {
    const result = extract_email_details(
      "Your verification code",
      "Your verification code is 482913.",
      undefined,
      "sam@example.com",
      "Sam",
    );

    expect(result.verification_code).toBe("482913");
  });
});
