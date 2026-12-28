/**
 * Block editor UI customization workaround
 *
 * All detection and conditional logic lives here. CSS only targets the
 * custom `wack-ui-hidden` class that this script applies.
 *
 * Per-feature flags are read from window.wackUiWorkaroundConfig, which is
 * injected by PHP before this script loads. Each flag corresponds to a
 * WordPress filter that child themes can use to disable specific features.
 *
 * Features and their config keys:
 * - heading-toolbar    : hide "Text alignment", "Bold", "Link" in heading toolbar;
 *                        disable "Align" support via blocks.registerBlockType filter
 * - separator-toolbar  : disable "Align" support; hide button as fallback if needed
 * - image-toolbar      : hide "Align", "Link", "Crop", "Add caption" group in toolbar;
 *                        disable "Align" support via blocks.registerBlockType filter
 * - image-sidebar      : hide "Settings" panel (alt text, aspect ratio, width, height…)
 * - table-sidebar      : hide "Fixed width table cells" toggle in the table block sidebar
 * - status-visibility  : hide "Password protection" and "Stick to the top of the blog"
 * - view-options-devices: hide device selection (Desktop / Tablet / Mobile) in View Options
 * - preview-button     : hide preview dropdown and/or View/Preview links by post status
 *
 * Note: aria-label selectors used to locate elements are Japanese locale strings.
 * They will not match on non-Japanese WordPress installations.
 * Relies on WordPress internal CSS classes and DOM structure,
 * so this may stop working after a WordPress version upgrade.
 * Verified on WordPress 6.9.3, 7.1 and 7.2.
 */

const config = window.wackUiWorkaroundConfig ?? {};
const CLASS_HIDDEN = "wack-ui-hidden";

// ============================================================
// Block filter: disable "Align" support per block type
// ============================================================

const alignDisabledBlocks = [
  config["heading-toolbar"] && "core/heading",
  config["separator-toolbar"] && "core/separator",
  config["image-toolbar"] && "core/image",
].filter(Boolean);

if (alignDisabledBlocks.length > 0) {
  wp.hooks.addFilter(
    "blocks.registerBlockType",
    "wack-foundation/ui-customization-workaround",
    (settings, name) => {
      if (!alignDisabledBlocks.includes(name)) return settings;
      return { ...settings, supports: { ...settings.supports, align: false } };
    },
  );
}

// ============================================================
// Block selection: mark toolbar and sidebar elements
// ============================================================

/**
 * Add wack-ui-hidden to an element if not already hidden.
 * Idempotent: classList.add is a no-op when the class is already present,
 * so calling this repeatedly is safe.
 *
 * @param {Element|null|undefined} el
 */
function hide(el) {
  el?.classList.add(CLASS_HIDDEN);
}

/**
 * Remove wack-ui-hidden from an element.
 * Called when a block is deselected to clean up any previously added classes,
 * in case the element persists in the DOM (e.g. due to re-rendering).
 *
 * @param {Element|null|undefined} el
 */
function show(el) {
  el?.classList.remove(CLASS_HIDDEN);
}

/**
 * Mark or unmark heading toolbar controls.
 * Targets "Text alignment" button and the "Bold / Link" group.
 * Elements are located via aria-label (Japanese locale).
 *
 * @param {boolean} isSelected
 */
function applyHeadingToolbar(isSelected) {
  const toolbar = document.querySelector(".block-editor-block-toolbar");

  // "Text alignment" button (aria-label: Japanese)
  const textAlignBtn = toolbar?.querySelector('[aria-label="テキストの配置"]');
  isSelected ? hide(textAlignBtn) : show(textAlignBtn);

  // "Bold / Link" group: locate via the bold button, then mark its parent group
  const boldGroup = toolbar
    ?.querySelector('[aria-label="太字"]')
    ?.closest(".components-toolbar-group");
  isSelected ? hide(boldGroup) : show(boldGroup);
}

/**
 * Mark or unmark separator toolbar controls.
 * Targets the "Align" group as a CSS fallback in case the block filter
 * did not suppress the button.
 *
 * @param {boolean} isSelected
 */
function applySeparatorToolbar(isSelected) {
  const toolbar = document.querySelector(".block-editor-block-toolbar");

  // "Align" group (aria-label: Japanese) — fallback when JS filter has no effect
  const alignGroup = toolbar
    ?.querySelector('[aria-label="配置"]')
    ?.closest(".components-toolbar-group");
  isSelected ? hide(alignGroup) : show(alignGroup);
}

/**
 * Mark or unmark image block toolbar and sidebar controls.
 *
 * Toolbar: "Align" is removed from DOM by the block filter, so "Crop"
 * is used as the stable anchor to locate the group.
 *
 * Sidebar: see applyImageSidebar().
 *
 * Also called from the MutationObserver below, because the "Crop" button is only
 * rendered after the image has loaded, and the sidebar panels are re-rendered
 * when switching tabs.
 *
 * @param {boolean} isSelected
 */
function applyImageElements(isSelected) {
  const toolbar = document.querySelector(".block-editor-block-toolbar");

  if (config["image-toolbar"]) {
    // "Crop" button (aria-label: Japanese) is always present after align is removed.
    // WordPress 7.2+ labels it "Edit image" instead.
    const cropGroup = toolbar
      ?.querySelector('[aria-label="切り抜き"], [aria-label="画像を編集"]')
      ?.closest(".components-toolbar-group");
    isSelected ? hide(cropGroup) : show(cropGroup);
  }

  if (config["image-sidebar"]) {
    applyImageSidebar(isSelected);
  }
}

/**
 * Mark or unmark the size controls (aspect ratio, width, height, resolution) in
 * the image block sidebar. The alt text always stays available.
 *
 * - WordPress 7.1+: aspect ratio, width and height have their own "Dimensions"
 *   panel, and the resolution is in a separate "Settings" panel.
 * - Up to 7.0: all of them share one "Settings" panel with the alt text, so the
 *   items have to be hidden individually.
 *
 * Everything is located by class names and control types (language-independent).
 *
 * @param {boolean} isSelected
 */
function applyImageSidebar(isSelected) {
  const inspector = document.querySelector(".block-editor-block-inspector");
  if (!inspector) return;

  const dimensionsPanel = inspector.querySelector(
    ".dimensions-block-support-panel",
  );
  isSelected ? hide(dimensionsPanel) : show(dimensionsPanel);

  // Other block support panels (e.g. "Border") can contain the same control types,
  // and are excluded by their class name
  const panels = inspector.querySelectorAll(
    '.components-tools-panel:not([class*="block-support-panel"])',
  );
  for (const panel of panels) {
    const items = [...panel.querySelectorAll(".components-tools-panel-item")];
    const sizeItems = items.filter((item) =>
      item.querySelector('.components-unit-control, select, [role="combobox"]'),
    );

    for (const item of items) {
      item.classList.toggle(
        CLASS_HIDDEN,
        isSelected && sizeItems.includes(item),
      );
    }

    // Do not leave an empty panel when it only has size controls
    const hasSizeItems = isSelected && sizeItems.length > 0;
    panel.classList.toggle(
      CLASS_HIDDEN,
      hasSizeItems && sizeItems.length === items.length,
    );

    // The panel menu lists the hidden items as well
    panel
      .querySelector(".components-tools-panel-header .components-dropdown-menu")
      ?.classList.toggle(CLASS_HIDDEN, hasSizeItems);
  }
}

/**
 * Mark or unmark the "Fixed width table cells" item in the table block sidebar.
 *
 * Core offers no way to remove this toggle. The table block renders it as the
 * first item of its "Settings" tools panel, followed by the "Header section"
 * and "Footer section" toggles. The item has no identifying class, so it is
 * located as the first item right after the panel header (language-independent).
 *
 * Also called from the MutationObserver below, because the panel items are
 * re-rendered when the table changes (e.g. inserting a table from the placeholder).
 *
 * Verified on WordPress 6.9.3, 7.1, 7.1.4 and 7.2.
 *
 * @param {boolean} isSelected
 */
function applyTableSidebar(isSelected) {
  const fixedLayoutItem = document
    .querySelector(".block-editor-block-inspector")
    ?.querySelector(
      ".components-tools-panel-header + .components-tools-panel-item",
    );

  // Guard: only the toggle item of the table "Settings" panel is targeted
  if (!fixedLayoutItem?.querySelector(".components-toggle-control")) return;

  isSelected ? hide(fixedLayoutItem) : show(fixedLayoutItem);
}

// Subscribe to block selection changes and update toolbar/sidebar marks.
// Tracked via prevBlockName to avoid redundant DOM work on unrelated store updates.
// requestAnimationFrame defers DOM queries until React has committed the toolbar.
let prevBlockName = null;
let pendingRafId = null;

wp.data.subscribe(() => {
  const blockName =
    wp.data.select("core/block-editor").getSelectedBlock()?.name ?? null;

  if (blockName === prevBlockName) return;
  prevBlockName = blockName;

  if (pendingRafId !== null) cancelAnimationFrame(pendingRafId);
  pendingRafId = requestAnimationFrame(() => {
    if (config["heading-toolbar"]) {
      applyHeadingToolbar(blockName === "core/heading");
    }
    if (config["separator-toolbar"]) {
      applySeparatorToolbar(blockName === "core/separator");
    }
    if (config["image-toolbar"] || config["image-sidebar"]) {
      applyImageElements(blockName === "core/image");
    }
    if (config["table-sidebar"]) {
      applyTableSidebar(blockName === "core/table");
    }
  });
});

// ============================================================
// DOM observation: mark popup and dropdown menu elements
// ============================================================

/**
 * Hide the device selection group (Desktop / Tablet / Mobile) in the open
 * View Options menu.
 *
 * The menu is rendered outside the header and its markup depends on the version:
 * - WordPress 7.2+: popup with its own class, items grouped by role="group"
 * - Up to 7.1: generic dropdown menu without an identifying class, so it is only
 *   looked up while the View Options toggle is expanded
 */
function hideDeviceSelection() {
  const popup = document.querySelector(".editor-preview-dropdown__popup");
  if (popup) {
    const group = popup
      .querySelector('[role="menuitemradio"]')
      ?.closest('[role="group"]');
    hide(group);

    // Hide the separator that follows the group as well
    const next = group?.nextElementSibling;
    if (next?.getAttribute("role") === "separator") hide(next);
    return;
  }

  if (
    document.querySelector(
      '.editor-preview-dropdown__toggle[aria-expanded="true"]',
    )
  ) {
    hide(
      document
        .querySelector(
          '.components-dropdown-menu__menu [role="menuitemradio"]',
        )
        ?.closest(".components-menu-group"),
    );
  }
}

/**
 * Mark Status & Visibility popup items and View Options devices group.
 * These elements are only in the DOM when their respective popups are open,
 * so a MutationObserver is used to catch them when they appear.
 *
 * The `:not(.wack-ui-hidden)` selector prevents triggering repeated mutations
 * by only selecting elements that have not yet been hidden.
 */
function applyDynamicElements() {
  if (config["status-visibility"]) {
    // "Password protection" fieldset
    hide(
      document.querySelector(
        `.editor-change-status__password-fieldset:not(.${CLASS_HIDDEN})`,
      ),
    );

    // "Stick to the top of the blog" checkbox control
    hide(
      document.querySelector(
        `.editor-post-sticky__checkbox-control:not(.${CLASS_HIDDEN})`,
      ),
    );

    // WordPress 7.2+ renders both as form fields of the status panel, which is
    // located by its "draft" radio option (language-independent). The sticky field
    // is the only checkbox control in the panel.
    const statusPanel = document
      .querySelector('.dataforms-layouts__wrapper input[value="draft"]')
      ?.closest(".dataforms-layouts__wrapper");
    for (const selector of [
      ".fields-controls__password",
      ".components-checkbox-control",
    ]) {
      hide(
        statusPanel
          ?.querySelector(selector)
          ?.closest(".dataforms-layouts-regular__field"),
      );
    }
  }

  if (config["view-options-devices"]) {
    hideDeviceSelection();
  }

  if (
    (config["image-toolbar"] || config["image-sidebar"]) &&
    prevBlockName === "core/image"
  ) {
    applyImageElements(true);
  }

  if (config["table-sidebar"] && prevBlockName === "core/table") {
    applyTableSidebar(true);
  }
}

wp.domReady(() => {
  applyDynamicElements();

  // Observe the entire body for newly added nodes (popup, dropdown renders)
  const observer = new MutationObserver(applyDynamicElements);
  observer.observe(document.body, { childList: true, subtree: true });
});

// ============================================================
// Post status: show / hide preview dropdown and View/Preview links
// ============================================================

wp.domReady(() => {
  if (!config["preview-button"]) return;
  if (!wp.data?.select("core/editor")) return;

  const applyPreviewButtonVisibility = () => {
    const status = wp.data
      .select("core/editor")
      .getCurrentPostAttribute("status");

    // Published: hide the preview dropdown (device preview is irrelevant)
    // Private:   hide both the preview dropdown and the View/Preview header links
    // WordPress 7.2+ has no wrapper element, so the toggle button itself is hidden
    const previewDropdown =
      document.querySelector(".editor-preview-dropdown") ??
      document.querySelector(".editor-preview-dropdown__toggle");
    previewDropdown?.classList.toggle(
      CLASS_HIDDEN,
      status === "publish" || status === "private",
    );

    document
      .querySelectorAll(".editor-header__settings > a.components-button")
      .forEach((link) => {
        link.classList.toggle(CLASS_HIDDEN, status === "private");
      });
  };

  applyPreviewButtonVisibility();

  // Re-apply on status changes
  let prevStatus = null;
  wp.data.subscribe(() => {
    const status = wp.data
      .select("core/editor")
      .getCurrentPostAttribute("status");

    if (status === prevStatus) return;
    prevStatus = status;
    applyPreviewButtonVisibility();
  });

  // Re-apply when the header is rendered, which can happen after the status is set
  new MutationObserver(applyPreviewButtonVisibility).observe(document.body, {
    childList: true,
    subtree: true,
  });
});
