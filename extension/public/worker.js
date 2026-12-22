// Use a native sidebar where available. A separate window stays open while
// the user picks an element, unlike a toolbar popup.
const api = globalThis.browser ?? chrome;
api.action.onClicked.addListener(async (tab) => {
  try {
    if (api.sidebarAction?.open) {
      await api.sidebarAction.open();
      return;
    }
    if (api.sidePanel?.open) {
      await api.sidePanel.open({ windowId: tab.windowId });
      return;
    }
  } catch {
    // Some Chromium browsers expose the API but do not support opening it.
  }
  await api.windows.create({
    type: "popup",
    url: api.runtime.getURL("index.html?source=" + tab.windowId),
    width: 420,
    height: 700,
  });
});
