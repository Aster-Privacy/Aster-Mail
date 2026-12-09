//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.

#include <webkit2/webkit2.h>

static int exit_code = 4;
static const char *png_path;

static const char *sample_html =
  "<html><body style='font-size:64px;margin:8px;background:#fff'>"
  "<div>&#x1F1FA;&#x1F1F8; &#x1F1EF;&#x1F1F5; &#x1F3F3;&#xFE0F;&#x200D;&#x1F308;</div>"
  "<div>&#x1F468;&#x200D;&#x1F469;&#x200D;&#x1F467; &#x1F9D1;&#x200D;&#x1F4BB;</div>"
  "<div>&#x1F600;&#x1F525;&#x2764;&#xFE0F;&#x1F389;&#x1F4E7;</div>"
  "</body></html>";

static void on_web_process_terminated(WebKitWebView *view, WebKitWebProcessTerminationReason reason, gpointer data) {
  g_printerr("RESULT WEB_PROCESS_TERMINATED %d\n", reason);
  exit_code = 3;
  gtk_main_quit();
}

static void on_snapshot(GObject *source, GAsyncResult *result, gpointer data) {
  GError *error = NULL;
  cairo_surface_t *surface = webkit_web_view_get_snapshot_finish(WEBKIT_WEB_VIEW(source), result, &error);
  if (surface) {
    cairo_surface_write_to_png(surface, png_path);
    cairo_surface_destroy(surface);
  }
  if (exit_code == 4) {
    g_printerr("RESULT RENDER_OK\n");
    exit_code = surface ? 0 : 6;
  }
  gtk_main_quit();
}

static gboolean take_snapshot(gpointer view) {
  if (exit_code == 4) {
    webkit_web_view_get_snapshot(WEBKIT_WEB_VIEW(view), WEBKIT_SNAPSHOT_REGION_VISIBLE, WEBKIT_SNAPSHOT_OPTIONS_NONE, NULL, on_snapshot, NULL);
  }
  return FALSE;
}

static void on_load_changed(WebKitWebView *view, WebKitLoadEvent event, gpointer data) {
  if (event == WEBKIT_LOAD_FINISHED) {
    g_timeout_add(5000, take_snapshot, view);
  }
}

static gboolean give_up(gpointer data) {
  g_printerr("RESULT TIMEOUT\n");
  exit_code = 5;
  gtk_main_quit();
  return FALSE;
}

int main(int argc, char **argv) {
  png_path = argc > 1 ? argv[1] : "colr_render.png";
  gtk_init(&argc, &argv);
  GtkWidget *window = gtk_window_new(GTK_WINDOW_TOPLEVEL);
  gtk_window_set_default_size(GTK_WINDOW(window), 900, 400);
  WebKitWebView *view = WEBKIT_WEB_VIEW(webkit_web_view_new());
  gtk_container_add(GTK_CONTAINER(window), GTK_WIDGET(view));
  g_signal_connect(view, "web-process-terminated", G_CALLBACK(on_web_process_terminated), NULL);
  g_signal_connect(view, "load-changed", G_CALLBACK(on_load_changed), NULL);
  gtk_widget_show_all(window);
  webkit_web_view_load_html(view, sample_html, NULL);
  g_timeout_add(60000, give_up, NULL);
  gtk_main();
  return exit_code;
}
