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

static void on_terminated(WebKitWebView *view, WebKitWebProcessTerminationReason reason, gpointer data) {
  g_printerr("RESULT WEB_PROCESS_TERMINATED %d\n", reason);
  exit_code = 3;
  gtk_main_quit();
}

static gboolean finish(gpointer view) {
  const char *title = webkit_web_view_get_title(WEBKIT_WEB_VIEW(view));
  g_printerr("RESULT ALIVE title=%s\n", title ? title : "(null)");
  exit_code = title && (g_str_has_prefix(title, "PLAYED") || g_str_has_prefix(title, "CTX running")) ? 0 : 7;
  gtk_main_quit();
  return FALSE;
}

int main(int argc, char **argv) {
  const char *page = argc > 1 ? argv[1] : "about:blank";
  gtk_init(&argc, &argv);
  GtkWidget *window = gtk_window_new(GTK_WINDOW_TOPLEVEL);
  WebKitSettings *settings = webkit_settings_new();
  webkit_settings_set_media_playback_requires_user_gesture(settings, FALSE);
  webkit_settings_set_allow_file_access_from_file_urls(settings, TRUE);
  WebKitWebsitePolicies *policies = webkit_website_policies_new_with_policies("autoplay", WEBKIT_AUTOPLAY_ALLOW, NULL);
  WebKitWebView *view = WEBKIT_WEB_VIEW(g_object_new(WEBKIT_TYPE_WEB_VIEW, "settings", settings, "website-policies", policies, NULL));
  gtk_container_add(GTK_CONTAINER(window), GTK_WIDGET(view));
  g_signal_connect(view, "web-process-terminated", G_CALLBACK(on_terminated), NULL);
  gtk_widget_show_all(window);
  webkit_web_view_load_uri(view, page);
  g_timeout_add(14000, finish, view);
  gtk_main();
  return exit_code;
}
