# WACK Foundation Theme

- [WACK Foundation Theme](#wack-foundation-theme)
  - [Overview](#overview)
  - [Purpose \& Design Philosophy](#purpose--design-philosophy)
    - [Key Principles](#key-principles)
  - [Installation](#installation)
    - [Installing via Composer](#installing-via-composer)
    - [Using as a Parent Theme](#using-as-a-parent-theme)
    - [Setting Up PSR-4 Autoloading](#setting-up-psr-4-autoloading)
  - [Features](#features)
    - [Appearance](#appearance)
      - [Admin Favicon](#admin-favicon)
    - [Comment](#comment)
      - [Comment Disabler](#comment-disabler)
    - [Dashboard](#dashboard)
      - [Dashboard Disabler](#dashboard-disabler)
        - [`wack_dashboard_redirect_url`](#wack_dashboard_redirect_url)
        - [`wack_dashboard_allowed_capabilities`](#wack_dashboard_allowed_capabilities)
    - [Editor](#editor)
      - [Block Type Controller](#block-type-controller)
        - [`wack_block_type_enabled_types`](#wack_block_type_enabled_types)
        - [`wack_block_type_heading_level_options`](#wack_block_type_heading_level_options)
      - [Block Style Manager](#block-style-manager)
        - [`wack_block_style_enabled_styles`](#wack_block_style_enabled_styles)
      - [Block Supports Controller](#block-supports-controller)
        - [`wack_block_supports_enabled_supports`](#wack_block_supports_enabled_supports)
      - [Format Controller](#format-controller)
        - [`wack_text_format_enabled_types`](#wack_text_format_enabled_types)
      - [Link Suggestion Disabler](#link-suggestion-disabler)
        - [`wack_link_suggestion_disabled`](#wack_link_suggestion_disabled)
      - [Block Variation Manager](#block-variation-manager)
        - [`wack_block_enabled_variations`](#wack_block_enabled_variations)
      - [Content Editor Disabler](#content-editor-disabler)
        - [`wack_content_editor_disabled_post_types`](#wack_content_editor_disabled_post_types)
      - [Quick Edit Disabler](#quick-edit-disabler)
        - [`wack_quick_edit_enabled_post_types`](#wack_quick_edit_enabled_post_types)
      - [UI Customization Workaround](#ui-customization-workaround)
        - [`wack_ui_workaround_disabled_features`](#wack_ui_workaround_disabled_features)
      - [Block Pattern Disabler](#block-pattern-disabler)
        - [`wack_block_pattern_disabled`](#wack_block_pattern_disabled)
      - [Openverse Disabler](#openverse-disabler)
        - [`wack_openverse_disabled`](#wack_openverse_disabled)
    - [Media](#media)
      - [Image Size Control](#image-size-control)
        - [`wack_image_size_control_custom_sizes`](#wack_image_size_control_custom_sizes)
      - [Media Filename Normalizer](#media-filename-normalizer)
        - [`media_filename_generator`](#media_filename_generator)
    - [Security](#security)
      - [REST API Controller](#rest-api-controller)
        - [`wack_rest_api_namespace_whitelist`](#wack_rest_api_namespace_whitelist)
        - [`wack_rest_api_forbidden_routes`](#wack_rest_api_forbidden_routes)
      - [XML-RPC Disabler](#xml-rpc-disabler)
    - [Health Check](#health-check)
      - [Health Check Endpoint](#health-check-endpoint)
    - [PostType \& Taxonomy Base Classes](#posttype--taxonomy-base-classes)
      - [BasePostType](#baseposttype)
      - [BaseTaxonomy](#basetaxonomy)
    - [Validation](#validation)
      - [BaseValidation](#basevalidation)
  - [Killer Pads Users](#killer-pads-users)

## Overview

WACK Foundation is a battle-tested parent theme designed specifically for headless WordPress deployments. It provides a curated set of features that disable unnecessary functionality by default while offering granular control through WordPress filters to re-enable features as needed.

By using this as a parent theme, you gain:
- **Security hardening** out of the box (XML-RPC disabled, REST API access control, etc.)
- **Block editor optimization** for headless workflows (reduced block types, disabled Quick Edit, etc.)
- **Filter-based extensibility** for all features
- **Zero configuration** required for sensible defaults

## Purpose & Design Philosophy

This theme is built for **headless WordPress** setups where:
- Content is managed in WordPress but rendered on a separate frontend
- The block editor (Gutenberg) is used for structured content authoring
- Security and performance are prioritized over convenience features
- Child themes extend functionality through filters rather than overriding templates

### Key Principles

1. **Deny by default, allow by exception**: Features are disabled unless explicitly enabled
2. **Filter-driven configuration**: All behavior is customizable via WordPress filters (except abstract base classes like `BasePostType`, `BaseTaxonomy`, and `BaseValidation`, which require class inheritance)
3. **Minimal footprint**: No bloat, no legacy compatibility, no frontend assets
4. **Developer-friendly**: Clear APIs, comprehensive documentation, predictable behavior

## Installation

### Installing via Composer

This theme is available only through Composer.

**Installation steps:**

1. Require the theme package:

```bash
composer require kodansha/wack-foundation
```

2. The theme will be installed to `web/app/themes/wack-foundation` (when using Bedrock) or `wp-content/themes/wack-foundation` (standard WordPress).

3. Activate the theme or use it as a parent theme for your child theme.

### Using as a Parent Theme

To use WACK Foundation as a parent theme, specify it in your child theme's `style.css`:

```css
/*
Theme Name: Your Child Theme Name
Template: wack-foundation
Version: 1.0.0
*/
```

The `Template` field must match the directory name of the WACK Foundation theme.

### Setting Up PSR-4 Autoloading

To use abstract base classes like `BasePostType`, `BaseTaxonomy`, and `BaseValidation`, you'll need to set up PSR-4 autoloading for your child theme.

**For Bedrock projects:**

Add your theme namespace to `composer.json`:

```json
{
  "autoload": {
    "psr-4": {
      "MyTheme\\": "web/app/themes/my-theme/src/"
    }
  }
}
```

After updating `composer.json`, regenerate the autoloader:

```bash
composer dump-autoload
```

**Directory structure:**

Organize your classes following PSR-4 conventions:

```
web/app/themes/my-theme/  (or wp-content/themes/my-theme/)
├── src/
│   ├── PostTypes/
│   │   ├── AuthorPostType.php      (MyTheme\PostTypes\AuthorPostType)
│   │   └── ProductPostType.php     (MyTheme\PostTypes\ProductPostType)
│   ├── Taxonomies/
│   │   └── GenreTaxonomy.php       (MyTheme\Taxonomies\GenreTaxonomy)
│   └── Validations/
│       └── PostValidation.php      (MyTheme\Validations\PostValidation)
├── functions.php
└── style.css
```

**Example class file** (`src/PostTypes/AuthorPostType.php`):

```php
<?php
namespace MyTheme\PostTypes;

use WackFoundation\PostType\BasePostType;

class AuthorPostType extends BasePostType
{
    public static function postTypeName(): string
    {
        return 'author';
    }

    public static function postTypeLabel(): string
    {
        return 'Author';
    }

    public function __construct()
    {
        $this->menu_icon = 'dashicons-admin-users';
        $this->menu_position = 5;
        $this->extra_args = [
            'supports' => ['title', 'editor', 'thumbnail'],
        ];
    }
}
```

**Register in functions.php:**

```php
<?php
// functions.php
new MyTheme\PostTypes\AuthorPostType()->register();
new MyTheme\Taxonomies\GenreTaxonomy()->register(['author']);
new MyTheme\Validations\PostValidation();
```

## Features

### Appearance

#### Admin Favicon

Automatically sets custom favicons for the WordPress admin dashboard and login page by detecting favicon files in your theme's root directory.

**Supported files** (priority order):
1. `favicon.ico` - ICO format (recommended for compatibility)
2. `favicon.png` - PNG format (modern browsers)
3. `favicon.svg` - SVG format (scalable vector graphics)

**How it works:**
- Place a favicon file (`favicon.ico`, `favicon.png`, or `favicon.svg`) in your theme's root directory
- The class automatically detects and outputs the appropriate `<link>` tag
- MIME types are auto-detected from file extension
- Child themes inherit and can override parent theme favicons

**No configuration needed** - just add the file to your theme directory.

---

### Comment

#### Comment Disabler

Completely disables comments and trackbacks functionality for headless WordPress.

**What it disables:**
- Comment support for all public post types
- Comment-related admin UI (menus, dashboard modules, profile shortcuts)
- REST API comment endpoints (`/wp/v2/comments`, etc.)
- XML-RPC comment methods (`wp.newComment`, `wp.editComment`, etc.)
- Comment widgets and admin bar items

**What it preserves:**
- Logged-in users with `edit_posts` capability retain full access (for Gutenberg)
- Frontend template rendering (this is admin/API-only)

**No filters available** - comments are always disabled by this theme. This feature cannot be turned off.

---

### Dashboard

#### Dashboard Disabler

Disables the WordPress admin dashboard (`index.php`) and redirects users to a more useful admin page.

**Default behavior:**
- Redirects all users to the posts list (`edit.php`)
- Removes the "Dashboard" menu item from the admin sidebar

**Filters:**

##### `wack_dashboard_redirect_url`

Customize the redirect destination URL.

```php
<?php
// Redirect to pages list instead of posts
add_filter('wack_dashboard_redirect_url', fn() => 'edit.php?post_type=page');

// Redirect to a custom page
add_filter('wack_dashboard_redirect_url', fn() => 'admin.php?page=my-custom-page');
```

**Parameters:**
- (none) - Returns a string URL path relative to `admin_url()`

**Default:** `'edit.php'` (posts list)

##### `wack_dashboard_allowed_capabilities`

Allow specific user capabilities to access the dashboard.

```php
<?php
// Allow administrators to see the dashboard
add_filter('wack_dashboard_allowed_capabilities', function($capabilities) {
    $capabilities[] = 'manage_options';
    return $capabilities;
});

// Allow editors and admins
add_filter('wack_dashboard_allowed_capabilities', function($capabilities) {
    $capabilities[] = 'manage_options';
    $capabilities[] = 'edit_others_posts';
    return $capabilities;
});
```

**Parameters:**
- `array $capabilities` - Array of capability strings

**Default:** `[]` (no users can access dashboard)

---

### Editor

#### Block Type Controller

Controls which Gutenberg blocks are available in the block editor. Uses a minimal whitelist approach.

**Default allowed blocks:**
- `core/heading`
- `core/image`
- `core/list`
- `core/list-item`
- `core/paragraph`

All other blocks (including media, embeds, widgets, etc.) are **disabled by default**.

**Important:** Some of the default blocks have variations (e.g., `core/paragraph` has stretchy-paragraph). All block variations are **disabled by default** even if the block itself is enabled. You must use the `wack_block_enabled_variations` filter to selectively enable specific variations. See [Block Variation Manager](#block-variation-manager) for details.

Example: Enable core/embed block and YouTube embeds:
```php
// First, enable the embed block
add_filter('wack_block_type_enabled_types', fn($blocks) => array_merge($blocks, [
    'core/embed',
]));

// Then, enable specific embed variations
add_filter('wack_block_enabled_variations', fn() => [
    'core/embed' => ['youtube'],
]);
```

**Filter:**

##### `wack_block_type_enabled_types`

Extend the list of allowed block types.

```php
<?php
// Add additional core blocks
add_filter('wack_block_type_enabled_types', fn($default_blocks) => array_merge($default_blocks, [
    'core/table',
    'core/video',
    'core/gallery',
    'core/quote',
    'core/code',
]));

// Replace entirely (not recommended)
add_filter('wack_block_type_enabled_types', fn() => [
    'core/paragraph',
    'core/heading',
    'my-custom/block',
]);
```

**Parameters:**
- `array $default_blocks` - Array of default block type names

**Default:** `BlockType::DEFAULT_ALLOWED_BLOCK_TYPES`

##### `wack_block_type_heading_level_options`

Controls which heading levels are selectable in the `core/heading` block.

```php
<?php
// Restrict heading levels to H2 and H3 only
add_filter('wack_block_type_heading_level_options', fn() => [2, 3]);
```

**Parameters:**
- `array $level_options` - Array of heading level numbers

**Default:** `BlockType::DEFAULT_HEADING_LEVEL_OPTIONS` (`[1, 2, 3, 4, 5, 6]`)

**Block type reference:**
Primary (PHP – suitable for CLI, diagnostics, CI):
```php
$registry = \WP_Block_Type_Registry::get_instance();
$all_blocks = $registry->get_all_registered(); // array keyed by block name
foreach ($all_blocks as $name => $block) {
    // $name example: 'core/paragraph'
    // Access meta: $block->title, $block->category, $block->supports
}
```
Secondary (browser console quick lookup): `wp.blocks.getBlockTypes()`
Reference docs: https://developer.wordpress.org/block-editor/reference-guides/core-blocks/

---

#### Block Style Manager

Controls which block styles are available for core and custom blocks. Disables non-default styles by default.

**Default behavior:**
- Only "default" block styles are enabled
- Non-default styles (like "outline" button, "rounded" image, etc.) are disabled

**Filter:**

##### `wack_block_style_enabled_styles`

Specify which block styles should be available. Format: associative array mapping block names to arrays of style names.

```php
<?php
// Enable specific non-default styles
add_filter('wack_block_style_enabled_styles', fn() => [
    'core/button' => ['outline'],
    'core/quote' => ['plain'],
    'core/image' => ['rounded'],
    'core/separator' => ['wide', 'dots'],
]);
```

**Parameters:**
- `array<string, string[]> $styles` - Associative array of block styles

**Default:** `[]` (all non-default styles disabled, only default styles available)

**Block style reference:**
Default styles (like `core/button:fill`, `core/image:default`) are always available and cannot be disabled.

Primary (PHP – enumerating styles):
```php
$registry = \WP_Block_Type_Registry::get_instance();
$styles = [];
foreach ($registry->get_all_registered() as $block) {
    if (!empty($block->styles)) {
        $styles[$block->name] = $block->styles; // each style array has keys like 'name', 'label', 'isDefault'
    }
}
// $styles maps block name => array of style meta arrays
```
Secondary (browser console quick lookup):
`wp.blocks.getBlockTypes().filter(b => b.styles?.length).map(b => ({block: b.name, styles: b.styles}))`

---

#### Block Supports Controller

Controls which block supports are available per block in the block editor. Block supports are the features that blocks expose in the editor UI, such as alignment, borders, colors, and typography controls.

**Default behavior:**
- No blocks are affected (the filter returns an empty array by default, leaving all blocks unchanged)
- Use the filter to specify which top-level support keys should remain enabled per block
- Only blocks explicitly listed in the filter are affected; all other blocks remain unchanged

**Design notes:**
- **Whitelist scope:** Unlike Block Style Manager (which affects all registered blocks), this class only modifies blocks explicitly listed in the filter. This prevents unintended disruption of unrelated blocks.
- **Top-level keys only:** Only top-level support keys are controlled (e.g., `color`, `typography`). Support keys whose values are objects (e.g., `color: { gradient: true }`) will be disabled entirely when their top-level key is omitted. For granular control of nested support properties (e.g., enabling `color` but disabling gradients), use an additional `blocks.registerBlockType` filter directly in JavaScript.

**Filter:**

##### `wack_block_supports_enabled_supports`

Specify which top-level support keys should remain enabled for each block. Support keys not listed for a given block will be set to `false`.

```php
<?php
add_filter('wack_block_supports_enabled_supports', fn() => [
    'core/buttons' => [
        'anchor',
        '__experimentalExposeControlsToChildren',
        'color',
        'spacing',
        'typography',
        '__experimentalBorder',
        'layout',
        'interactivity',
        'contentRole',
        // 'align' is intentionally omitted to disable wide/full alignment
    ],
    'core/button' => [
        'anchor',
        'splitting',
        'color',
        'typography',
        'shadow',
        'spacing',
        'interactivity',
        // '__experimentalBorder' is intentionally omitted to disable the border panel
    ],
]);
```

**Parameters:**
- `array<string, string[]> $supports` - Associative array mapping block names to arrays of enabled top-level support key strings

**Default:** `[]` (no blocks affected; all blocks remain unchanged)

**Block supports reference:**

Primary (PHP – suitable for CLI, diagnostics, CI):
```php
$block = \WP_Block_Type_Registry::get_instance()->get_registered('core/button');
$non_false = array_keys(array_filter(
    $block->supports ?? [],
    fn($v) => $v !== false && $v !== null,
));
// e.g., ['anchor', 'splitting', 'color', 'typography', ...]
```
Secondary (browser console quick check):
`wp.blocks.getBlockTypes().map(b => ({ block: b.name, supports: Object.keys(b.supports ?? {}).filter(k => b.supports[k] !== false) }))`

---

#### Format Controller

Controls which text formatting options are available in the Rich Text toolbar (bold, italic, link, etc.).

**Default behavior:**
- **All** text formats are disabled by default (empty array)
- Use the filter to enable specific formats

**Filter:**

##### `wack_text_format_enabled_types`

Specify which text formats should be enabled.

```php
<?php
// Enable basic formatting
add_filter('wack_text_format_enabled_types', fn() => [
    'core/bold',
    'core/italic',
    'core/link',
]);

// Enable extended formatting
add_filter('wack_text_format_enabled_types', fn() => [
    'core/bold',
    'core/code',
    'core/italic',
    'core/link',
    'core/strikethrough',
    'core/underline',
]);

// Enable all available formats
add_filter('wack_text_format_enabled_types', fn() => [
    'core/bold',
    'core/code',
    'core/italic',
    'core/link',
    'core/strikethrough',
    'core/subscript',
    'core/superscript',
    'core/text-color',
    'core/underline',
]);
```

**Parameters:**
- `array $formats` - Array of format type identifiers

**Default:** `[]` (all formats disabled)

**Format type reference:**
- Full list: https://github.com/WordPress/gutenberg/tree/trunk/packages/format-library
- Runtime inspection: Run `wp.data.select('core/rich-text').getFormatTypes()` in browser console

---

#### Link Suggestion Disabler

Disables link search suggestions in the WordPress block editor's link insertion interface. This prevents users from selecting internal posts/pages when inserting links, which is particularly useful for headless WordPress installations where internal post URLs should not be used.

**Default behavior:**
- Link suggestions (internal post/page search) are **disabled by default**
- Users can only insert links by manually typing or pasting URLs
- The link insertion dialog will not show WordPress post/page suggestions

**Why disable link suggestions?**
In headless WordPress setups, the frontend is served from a different domain or application. Internal WordPress post permalinks (e.g., `https://wp.example.com/post-slug/`) should not be used in content, as they would point to the WordPress admin domain rather than the actual frontend. By disabling suggestions, editors are forced to manually insert the correct frontend URLs.

**Filter:**

##### `wack_link_suggestion_disabled`

Control whether link suggestions should be disabled.

```php
<?php
// Enable link suggestions (not recommended for headless)
add_filter('wack_link_suggestion_disabled', fn() => false);

// Explicitly disable (default behavior, no filter needed)
add_filter('wack_link_suggestion_disabled', fn() => true);
```

**Parameters:**
- `bool $disabled` - Whether to disable link suggestions

**Default:** `true` (suggestions disabled)

**Technical implementation:**
The feature uses `wp.data.subscribe()` to continuously monitor the block editor's `__experimentalFetchLinkSuggestions` setting, as WordPress overwrites this setting multiple times during editor initialization. The override returns an empty array to prevent any suggestions from appearing.

**Reference:**
https://wordpress.org/support/topic/modify-gutenberg-link-dialog-suggestions/

---

#### Block Variation Manager

Controls which block variations are available in the block editor. This can be used to restrict variations for any block type, such as embed blocks (YouTube, Twitter, Vimeo, etc.).

**Default behavior:**
- **All WordPress core blocks with variations** default to having all variations disabled (empty array) unless explicitly configured
- This provides consistent behavior across all variation-enabled blocks
- Prevents unwanted variations (like WordPress 6.9+ stretchy variations) from being enabled by default

**Blocks with variations:**

The following 18 blocks have variations registered and will default to having all variations disabled. To enable specific variations, use the filter with the exact variation names listed below.

| Block Name | Available Variation Names |
|:-----------|:--------------------------|
| `core/categories` | `terms`, `categories` |
| `core/columns` | `one-column-full`, `two-columns-equal`, `two-columns-one-third-two-thirds`, `two-columns-two-thirds-one-third`, `three-columns-equal`, `three-columns-wider-center` |
| `core/cover` | `cover` |
| `core/embed` | `twitter`, `youtube`, `facebook`, `instagram`, `wordpress`, `soundcloud`, `spotify`, `flickr`, `vimeo`, `animoto`, `cloudup`, `collegehumor`, `crowdsignal`, `dailymotion`, `imgur`, `issuu`, `kickstarter`, `mixcloud`, `pocket-casts`, `reddit`, `reverbnation`, `scribd`, `smugmug`, `speaker-deck`, `tiktok`, `ted`, `tumblr`, `videopress`, `wordpress-tv`, `amazon-kindle`, `pinterest`, `wolfram-cloud`, `bluesky` |
| `core/group` | `group`, `group-row`, `group-stack`, `group-grid` |
| `core/heading` | `heading`, `stretchy-heading` |
| `core/navigation-link` | `post`, `page`, `category`, `tag`, `photo_book`, `back_number`, `back_number_category`, `cover_talent` |
| `core/paragraph` | `paragraph`, `stretchy-paragraph` |
| `core/post-date` | `post-date`, `post-date-modified` |
| `core/post-navigation-link` | `post-previous`, `post-next` |
| `core/post-terms` | `category`, `post_tag`, `back_number_category`, `cover_talent` |
| `core/post-time-to-read` | `time-to-read`, `word-count` |
| `core/query` | `title-date`, `title-excerpt`, `title-date-excerpt`, `image-date-title` |
| `core/query-title` | `archive-title`, `search-title`, `post-type-label` |
| `core/search` | `default` |
| `core/social-link` | `wordpress`, `fivehundredpx`, `amazon`, `bandcamp`, `behance`, `bluesky`, `chain`, `codepen`, `deviantart`, `discord`, `dribbble`, `dropbox`, `etsy`, `facebook`, `feed`, `flickr`, `foursquare`, `goodreads`, `google`, `github`, `gravatar`, `instagram`, `lastfm`, `linkedin`, `mail`, `mastodon`, `meetup`, `medium`, `patreon`, `pinterest`, `pocket`, `reddit`, `skype`, `snapchat`, `soundcloud`, `spotify`, `telegram`, `threads`, `tiktok`, `tumblr`, `twitch`, `twitter`, `vimeo`, `vk`, `whatsapp`, `x`, `yelp`, `youtube` |
| `core/template-part` | `area_header`, `area_footer` |
| `core/terms-query` | `name`, `name-count` |

**Note:** Some variation names (like `photo_book`, `back_number`, etc.) are specific to this project's custom post types and taxonomies.

**Filter:**

##### `wack_block_enabled_variations`

Specify which variations should be available for each block type.

```php
<?php
// Enable YouTube embeds only
add_filter('wack_block_enabled_variations', fn() => [
    'core/embed' => ['youtube'],
]);

// Enable specific column layouts
add_filter('wack_block_enabled_variations', fn() => [
    'core/columns' => [
        'two-columns-equal',               // 50-50 layout
        'three-columns-equal',             // 33-33-33 layout
        'two-columns-one-third-two-thirds', // 33-66 layout
    ],
]);

// Enable specific query variations
add_filter('wack_block_enabled_variations', fn() => [
    'core/query' => [
        'title-date',         // Title and date layout
        'title-excerpt',      // Title and excerpt layout
    ],
]);

// Control variations for multiple block types
add_filter('wack_block_enabled_variations', fn() => [
    'core/embed' => ['youtube'],
    'core/columns' => ['two-columns-equal', 'three-columns-equal'],
    'core/post-date' => ['post-date', 'post-date-modified'],
    'core/navigation-link' => ['post', 'page', 'category'],
    // Other blocks default to [] (all variations disabled)
]);
```

**Parameters:**
- `array<string, array> $variations` - Map of block types to their enabled variation slugs

**Default:** `[]` (no blocks configured; all 18 blocks with variations default to empty arrays)

**Runtime inspection:**
To see all available variations for a specific block, run the following in the browser console:
```javascript
wp.blocks.getBlockVariations('core/embed')

// Or to see all blocks with variations:
wp.blocks.getBlockTypes()
  .map(b => ({name: b.name, variations: wp.blocks.getBlockVariations(b.name) || []}))
  .filter(b => b.variations.length > 0)
```

---

#### Content Editor Disabler

Hides the content editor (title and content fields) for specific post types where structured content is managed entirely through ACF or custom fields.

**Default behavior:**
- No post types have the editor disabled (empty array)

**Why not remove 'editor' support?**
While you can disable the content editor by removing `'editor'` from a post type's `supports` array, this prevents the Gutenberg UI from loading entirely. This class allows you to hide the content editor while maintaining the block editor interface, ensuring a consistent UI across all post types.

**Filter:**

##### `wack_content_editor_disabled_post_types`

Specify which post types should have their content editor hidden.

```php
<?php
// Hide content editor for 'author' and 'product' post types
add_filter('wack_content_editor_disabled_post_types', fn() => [
    'author',
    'product',
]);

// Hide for a single post type
add_filter('wack_content_editor_disabled_post_types', fn() => ['landing-page']);
```

**Parameters:**
- `array $post_types` - Array of post type slugs

**Default:** `[]` (no post types affected)

**How it works:**
- Loads a CSS file that hides the editor interface
- Only loads on the specified post types
- Content is still stored in the database; only the UI is hidden
- Preserves the Gutenberg block editor UI for consistency

---

#### Quick Edit Disabler

Disables the "Quick Edit" inline editing functionality in WordPress admin post lists.

**Default behavior:**
- Quick Edit is **disabled for all post types** by default

**Filter:**

##### `wack_quick_edit_enabled_post_types`

Specify which post types should have Quick Edit enabled.

```php
<?php
// Enable Quick Edit for posts and pages
add_filter('wack_quick_edit_enabled_post_types', fn() => [
    'post',
    'page',
]);

// Enable for custom post type
add_filter('wack_quick_edit_enabled_post_types', fn($types) => array_merge(
    $types,
    ['product', 'event']
));
```

**Parameters:**
- `array $post_types` - Array of post type slugs where Quick Edit should be enabled

**Default:** `[]` (Quick Edit disabled for all post types)

**Why disable Quick Edit?**
- Prevents inconsistent data when using structured content (ACF, custom fields)
- Forces editors to use the full editor where validation rules apply
- Reduces accidental edits in headless workflows

---

#### UI Customization Workaround

Hides specific block editor UI controls that cannot be suppressed through standard theme customization or block supports configuration. All adjustments are enabled by default; individual features can be disabled via a single filter.

**Default behavior:**
- All 8 adjustment groups are active

**Adjustment groups and their feature keys:**

| Feature key | What is hidden |
|---|---|
| `heading-toolbar` | "Text alignment", "Bold", "Link" controls in the heading block toolbar; "Align" button support disabled |
| `separator-toolbar` | "Align" button support disabled (hidden as fallback if the JS filter has no effect) |
| `image-toolbar` | "Align", "Link", "Crop", "Add caption" group in the image block toolbar; "Align" button support disabled |
| `image-sidebar` | "Settings" panel in the image block sidebar (alt text, aspect ratio, width, height, resolution) |
| `table-sidebar` | "Fixed width table cells" toggle in the table block sidebar ("Header section" and "Footer section" remain) |
| `status-visibility` | "Password protection" and "Stick to the top of the blog" in the Status & Visibility popup |
| `view-options-devices` | Device selection group (Desktop / Tablet / Mobile) in the View Options menu |
| `preview-button` | Preview dropdown when published; preview dropdown and View/Preview links when private |

**Filter:**

##### `wack_ui_workaround_disabled_features`

Pass an array of feature keys to disable specific adjustment groups. All features are enabled by default; only the listed keys are disabled.

```php
<?php
// Disable a single feature
add_filter('wack_ui_workaround_disabled_features', fn(array $disabled): array => [
    ...$disabled, 'status-visibility',
]);

// Disable multiple features
add_filter('wack_ui_workaround_disabled_features', fn(array $disabled): array => [
    ...$disabled, 'image-toolbar', 'image-sidebar', 'preview-button',
]);
```

**Parameters:**
- `string[] $disabled` - Feature keys to disable

**Default:** `[]` (all features enabled)

**How it works:**
- PHP resolves the filter and passes the resulting config to JavaScript as `window.wackUiWorkaroundConfig`
- JavaScript handles all detection and conditional logic: it locates target elements using WP block APIs and DOM queries, then applies/removes the `wack-ui-hidden` class
- CSS is reduced to a single rule — `.wack-ui-hidden { display: none !important }` — with no direct dependency on WordPress internal class names
- When all features are disabled, no assets are enqueued

> **Note:** Some element selectors rely on Japanese locale `aria-label` strings and will not match on non-Japanese WordPress installations. The implementation also relies on WordPress internal CSS classes and DOM structure; adjustments may stop working after a WordPress core upgrade. Verified on WordPress 6.9.3.

---

#### Block Pattern Disabler

Removes block patterns from the block editor. Pattern registration is stopped on the server side, and the "Patterns" tab of the block inserter is hidden.

**Default behavior:**
- All block patterns are **disabled by default**
- The "Patterns" tab is hidden in the block inserter
- No pattern is offered in the slash (`/`) inserter or in block placeholders

**Why disable block patterns?**
Patterns insert predefined markup that usually contains block types outside the allowed list (see [Block Type Controller](#block-type-controller)). In a headless setup the frontend renders only a curated set of blocks, so a pattern inserted by an editor easily produces content the frontend cannot render. Patterns from the wordpress.org pattern directory are fetched from an external service as well, so their markup cannot be reviewed in advance.

**What is stopped:**

| Hook | Patterns it covers |
|---|---|
| `after_setup_theme` (`remove_theme_support('core-block-patterns')`) | Patterns bundled with WordPress core (`core/query-*`, `core/navigation-overlay-*`), plus the core and featured patterns of the pattern directory, which are only loaded while this theme support is present |
| `should_load_remote_block_patterns` filter | Any remaining remote patterns from the wordpress.org pattern directory |
| `init` (priority `PHP_INT_MAX`) | Patterns registered by themes (`patterns/` directory) and plugins |
| `enqueue_block_editor_assets` | Stylesheet that hides the "Patterns" tab in the inserter |

**Filter:**

##### `wack_block_pattern_disabled`

Control whether block patterns should be disabled.

```php
<?php
// Keep block patterns enabled
add_filter('wack_block_pattern_disabled', fn() => false);

// Explicitly disable (default behavior, no filter needed)
add_filter('wack_block_pattern_disabled', fn() => true);
```

**Parameters:**
- `bool $disabled` - Whether to disable block patterns

**Default:** `true` (patterns disabled)

**Technical implementation:**
Patterns reach the editor through the REST endpoint `wp/v2/block-patterns/patterns`, which reads the pattern registry at request time and loads remote patterns lazily. Hiding the UI is therefore not enough on its own: registration itself has to be stopped. WordPress core builds the inserter tabs from a fixed list, so the "Patterns" tab stays visible even when no pattern is registered, and user patterns (`wp_block` posts) are fetched separately via REST. The stylesheet hides the tab button by matching the tab id suffix (`.block-editor-tabbed-sidebar__tab[id$="-patterns"]`), which leaves the "Blocks" and "Media" tabs untouched.

> **Note:** Hiding the tab relies on WordPress internal CSS classes and DOM structure, so it may stop working after a WordPress core upgrade. Verified on WordPress 7.1.

---

#### Openverse Disabler

Removes the "Openverse" category from the "Media" tab of the block inserter.

**Default behavior:**
- Openverse is **disabled by default**
- The other categories of the "Media" tab (media library entries) stay available

**Why disable Openverse?**
Openverse lets editors search openly licensed media on an external service (`api.openverse.org`) from within the inserter. On insertion, WordPress downloads the file and side-loads it into the media library with a generated attribution caption; when that fails, it offers to insert the image as an external URL instead — which the provider can remove without warning, as the core dialog itself points out. For an editorial workflow where every asset and its licensing is reviewed before publication, neither outcome is desirable.

**Filter:**

##### `wack_openverse_disabled`

Control whether the Openverse media category should be disabled.

```php
<?php
// Enable Openverse
add_filter('wack_openverse_disabled', fn() => false);

// Explicitly disable (default behavior, no filter needed)
add_filter('wack_openverse_disabled', fn() => true);
```

**Parameters:**
- `bool $disabled` - Whether to disable the Openverse media category

**Default:** `true` (Openverse disabled)

**Technical implementation:**
The `block_editor_settings_all` filter sets the `enableOpenverseMediaCategory` block editor setting to `false`. The block editor drops the `openverse` inserter media category whenever that setting is disabled, so no DOM-dependent workaround is needed and the feature is unaffected by WordPress upgrades.

**Reference:**
https://developer.wordpress.org/block-editor/reference-guides/filters/editor-filters/

---

### Media

#### Image Size Control

Controls which WordPress image sizes are automatically generated when images are uploaded. Uses a whitelist approach.

**Default behavior:**
- **All** WordPress default image sizes are disabled (thumbnail, medium, large, etc.)
- **All** auto-generated sizes are disabled
- Big image auto-resize threshold is disabled

**Filter:**

##### `wack_image_size_control_custom_sizes`

Define custom image sizes to generate.

```php
<?php
// Define custom image sizes
add_filter('wack_image_size_control_custom_sizes', fn() => [
    // Format: 'size-name' => [width, height, crop]
    // All parameters are optional except width

    // Fixed size with crop
    'card-thumbnail' => [400, 300, true],

    // Fixed size without crop (default)
    'hero-banner' => [1200, 600],

    // Width only (height auto-calculated)
    'content-width' => [800],

    // Width and height, no crop
    'gallery-large' => [1024, 768, false],

    // Width only with soft crop
    'post-thumbnail' => [600, 0, false],
]);
```

**Parameters:**
- `array $sizes` - Associative array mapping size names to `[width, height, crop]` arrays
  - `width` (int, required): Image width in pixels
  - `height` (int, optional): Image height in pixels (0 = auto)
  - `crop` (bool, optional): Whether to crop to exact dimensions (default: `false`)

**Default:** `[]` (no sizes generated)

**Size format:**
- Array values: `[width]`, `[width, height]`, or `[width, height, crop]`
- Crop can be `true` (center crop) or `false` (proportional resize)
- Height of `0` means auto-calculate based on aspect ratio

**What's disabled:**
- WordPress default sizes: `thumbnail`, `medium`, `medium_large`, `large`
- Theme-defined sizes via `add_image_size()`
- Big image threshold (no auto-resize of large originals)

---

#### Media Filename Normalizer

Automatically generates clean, unique filenames for uploaded media files using UUIDv7.

**Default behavior:**
- Original filenames are replaced with UUIDv7 identifiers
- File extensions are preserved
- Filenames are URL-safe and collision-resistant

**Example:**
- `my photo (1).jpg` → `01933b6e-8f12-7890-abcd-ef1234567890.jpg`
- `スクリーンショット 2024.png` → `01933b6e-9a3c-7def-1234-567890abcdef.png`

**Filter:**

##### `media_filename_generator`

Provide a custom filename generation function.

```php
<?php
// Use timestamp with random string
add_filter('media_filename_generator', fn($default, $original, $ext) =>
    date('Y-m-d-His') . '-' . wp_generate_password(8, false), 10, 3);

// Use sanitized original filename (not recommended for security)
add_filter('media_filename_generator', fn($default, $original, $ext) =>
    sanitize_file_name($original), 10, 3);

// Custom format with prefix
add_filter('media_filename_generator', fn($default, $original, $ext) =>
    'media-' . uniqid() . '-' . time(), 10, 3);
```

**Parameters:**
- `string $default_filename` - The default UUIDv7-based filename (without extension)
- `string $original_filename` - The original uploaded filename (without extension)
- `string $extension` - The file extension (e.g., `'jpg'`, `'png'`)

**Returns:** `string` - New filename (without extension)

**Default:** UUIDv7 identifier

**Why UUIDv7?**
- Time-ordered for better database indexing
- Globally unique (collision-resistant)
- URL-safe characters only
- No personal information leakage
- Consistent length and format

---

### Security

#### REST API Controller

Controls access to WordPress REST API endpoints using namespace whitelisting and route blacklisting.

**Default behavior:**
- **All** REST API access is denied by default (empty whitelist)
- Logged-in users with `edit_posts` capability have **full access** (required for Gutenberg)

**Security model:**
1. Check user capability → Allow if `edit_posts` (admin/editor users bypass all restrictions)
2. Check route blacklist → Deny if route is explicitly forbidden
3. Check namespace whitelist → Allow if namespace is whitelisted
4. Default deny → Reject all other requests

**Filters:**

##### `wack_rest_api_namespace_whitelist`

Add namespaces that should be publicly accessible.

```php
<?php
// Allow WordPress core API for public posts/pages
add_filter('wack_rest_api_namespace_whitelist', function($namespaces) {
    $namespaces[] = 'wp/v2';
    return $namespaces;
});

// Allow custom plugin API
add_filter('wack_rest_api_namespace_whitelist', function($namespaces) {
    $namespaces[] = 'my-plugin/v1';
    $namespaces[] = 'wc/v3'; // WooCommerce
    return $namespaces;
});
```

**Parameters:**
- `array $namespaces` - Array of namespace prefixes (e.g., `'wp/v2'`, `'my-plugin/v1'`)

**Default:** `[]` (no public access)

**How namespaces work:**
- Namespaces are matched by prefix: `'wp/v2'` matches `/wp/v2/posts`, `/wp/v2/pages`, etc.
- Leading slash is optional: `'wp/v2'` and `'/wp/v2'` are equivalent

##### `wack_rest_api_forbidden_routes`

Block specific routes even if their namespace is whitelisted.

```php
<?php
// Block user enumeration
add_filter('wack_rest_api_forbidden_routes', function($routes) {
    $routes[] = '/wp/v2/users';
    return $routes;
});

// Block multiple sensitive endpoints
add_filter('wack_rest_api_forbidden_routes', function($routes) {
    return array_merge($routes, [
        '/wp/v2/users',
        '/wp/v2/plugins',
        '/wp/v2/themes',
        '/wp/v2/settings',
    ]);
});
```

**Parameters:**
- `array $routes` - Array of route paths to block

**Default:** `[]` (no routes explicitly forbidden)

**Recommended blacklist for security:**
```php
add_filter('wack_rest_api_forbidden_routes', fn($routes) => array_merge($routes, [
    '/wp/v2/users',               // User enumeration
    '/wp/v2/plugins',             // Plugin disclosure
    '/wp/v2/themes',              // Theme disclosure
    '/wp/v2/settings',            // Site settings
    '/wp/v2/comments',            // Comments (if disabled)
]));
```

**Gutenberg compatibility:**
- Logged-in users with `edit_posts` capability bypass all restrictions
- This ensures the block editor works without additional configuration
- Public API access requires explicit whitelisting

---

#### XML-RPC Disabler

Completely disables XML-RPC functionality to prevent legacy API attacks.

**What it disables:**
- XML-RPC API endpoint (`xmlrpc.php`)
- All XML-RPC methods
- X-Pingback header
- Pingback functionality

**Security benefits:**
- Prevents brute force attacks via `system.multicall`
- Blocks DDoS attacks via pingback
- Reduces attack surface for headless WordPress

**No filters available** - XML-RPC is completely disabled. If you need XML-RPC for legacy integrations, do not instantiate this class.

**Note:** XML-RPC is a legacy API and is not needed for modern WordPress usage. The REST API and Application Passwords provide better alternatives.

---

### Health Check

#### Health Check Endpoint

Provides a lightweight health check endpoint at `/healthcheck` for load balancers and monitoring systems.

**Endpoint:** `/healthcheck`

**Behavior:**
- Single-site only: disabled on multisite (when `is_multisite()` returns `true`, i.e. `MULTISITE` is `true`, or `SUNRISE` is defined while `MULTISITE` is not defined). Use the `sunrise.php` drop-in described below instead
- Handled on the WordPress `parse_request` hook, confirming that PHP and the normal WordPress bootstrap have completed
- Returns HTTP 200 status code
- Calls `get_option('blogname')` as a lightweight database read
- Outputs plain text response: `OK`
- No authentication required (designed for infrastructure health checks)

> **Note:** `get_option()` may return a value from the object cache, so it does not always verify the current database connection. Use `$wpdb->check_connection(false)` when a live database connectivity check is required.

**Response format:**
```
OK
```

**Use cases:**
- Application Load Balancer (ALB) health checks
- Container orchestration (ECS, Kubernetes) liveness/readiness probes
- Uptime monitoring services
- CloudWatch Synthetics canaries

**Security considerations:**
- No sensitive information is exposed (only returns "OK")
- Database connectivity is verified but details are not disclosed
- Public access is intentional (required for load balancer health checks)
- Consider implementing IP restrictions at the infrastructure layer (WAF, ALB) if needed

**Multisite limitations:**

On multisite, WordPress identifies the current site from the request `Host` header before loading the theme. ALB health checks set the `Host` header to the target's private IP address, which does not match a registered domain, so WordPress redirects the request to the network URL with a `302` response. The request never reaches `parse_request`, and this endpoint cannot return `200`. A mu-plugin cannot work around this either, because mu-plugins are also loaded after WordPress has identified the current site.

- For this reason, this endpoint is automatically disabled on multisite (when `is_multisite()` returns `true`, i.e. `MULTISITE` is `true`, or `SUNRISE` is defined while `MULTISITE` is not defined). The theme does not register any `/healthcheck` handler in that case.
- For a host-independent health check on multisite, define the `SUNRISE` constant and handle the request in `WP_CONTENT_DIR/sunrise.php`. WordPress loads `sunrise.php` after initializing `$wpdb` but before identifying the current site from the `Host` header, so the drop-in can call `$wpdb->check_connection(false)` and return `200` on success or `503` on failure.
- Treating `302` as healthy in the ALB configuration does not guarantee that this handler ran, and should not be used as a permanent solution.

**Sample multisite implementation (`sunrise.php`):**

This theme does not provide `sunrise.php`. It is a WordPress drop-in that must be implemented and deployed by each project, separately from this theme. It requires two changes:

1. Define the `SUNRISE` constant in `wp-config.php` (or `config/application.php` on Bedrock):

```php
define('MULTISITE', true);
// ...other multisite constants...

// Load sunrise.php so the health check is handled before multisite identifies the current site.
define('SUNRISE', true);
```

> **Note:** When `MULTISITE` is not defined, `is_multisite()` returns `true` if `SUNRISE` is defined, and WordPress loads `ms-settings.php`. If `MULTISITE` is explicitly defined, its value takes precedence over `SUNRISE`. To avoid unintentionally enabling multisite behavior on a single-site installation, define `SUNRISE` only when multisite is enabled.

2. Place `sunrise.php` directly in `WP_CONTENT_DIR`:

- Standard WordPress: `wp-content/sunrise.php`
- Bedrock: `web/app/sunrise.php`

```php
<?php

$request_path = parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH);

if ($request_path !== '/healthcheck') {
    return;
}

global $wpdb;

// The ALB sends the target's IP address as the Host header, so respond before
// multisite tries to identify the current site from it.
$is_healthy = $wpdb instanceof wpdb && $wpdb->check_connection(false);

http_response_code($is_healthy ? 200 : 503);
header('Content-Type: text/plain; charset=utf-8');
header('Cache-Control: no-store');

echo $is_healthy ? 'ok' : 'unavailable';
exit;
```

On multisite, this theme's endpoint is disabled, so `/healthcheck` is answered only by the drop-in. Any other request returns early from `sunrise.php` and continues through the normal multisite bootstrap.

**No filters available** - On a single-site installation, the health check endpoint is always available at `/healthcheck`. To disable it, remove the `HealthCheckEndpoint` instantiation from `functions.php`.

---

### PostType & Taxonomy Base Classes

#### BasePostType

Abstract base class for registering custom post types with sensible defaults for headless WordPress.

**Features:**
- Simplified post type registration with minimal boilerplate
- Headless-friendly defaults (no frontend templates)
- Automatic REST API exposure
- Support for Gutenberg editor
- Automatic label generation with locale support (English/Japanese)

**Basic Usage:**
```php
<?php
namespace MyTheme\PostTypes;

use WackFoundation\PostType\BasePostType;

class AuthorPostType extends BasePostType
{
    public static function postTypeName(): string
    {
        return 'author';
    }

    public static function postTypeLabel(): string
    {
        return '著者'; // Or 'Author' for English
    }

    public function __construct()
    {
        $this->menu_position = 21;
        $this->menu_icon = 'dashicons-admin-users';
        $this->extra_args = [
            'supports' => ['title', 'editor', 'thumbnail'],
        ];
    }
}

// Register the post type
new AuthorPostType()->register();
```

**Label Generation:**
Labels are automatically generated based on the site's locale:
- Japanese locale (`ja*`): Uses Japanese label templates (e.g., "新規追加", "編集")
- Other locales: Uses English label templates (e.g., "Add New", "Edit")

The post type label from `postTypeLabel()` is automatically inserted into the templates.

**Customizing Labels:**
Override the `createLabels()` method in child classes. Use `buildLabelsFromTemplates()` for partial customization:
```php
<?php
protected function createLabels(): array
{
    $labels = $this->buildLabelsFromTemplates(static::postTypeLabel());
    $labels['add_new'] = 'Create New'; // Override specific label
    $labels['edit_item'] = 'Modify';
    return $labels;
}
```

**Required Methods:**
- `postTypeName()`: Return the post type slug (e.g., 'product', 'author')
- `postTypeLabel()`: Return the singular label (e.g., 'Product', '商品')
- `__construct()`: Initialize properties (menu_position, menu_icon, extra_args, etc.)

**Customizable Properties:**
- `$menu_icon`: Dashicon class or custom URL (default: `null`)
- `$menu_position`: Admin menu position (default: `20`)
- `$public`: Public visibility (default: `true`)
- `$publicly_queryable`: Publicly queryable (default: `true`)
- `$show_ui`: Show admin UI (default: `true`)
- `$show_in_rest`: REST API enabled (default: `true`)
- `$has_archive`: Enable archive (default: `true`)
- `$extra_args`: Additional `register_post_type()` arguments (default: `[]`)
  - Common usage: `supports`, `taxonomies`, `rewrite`, `capability_type`, etc.

---

#### BaseTaxonomy

Abstract base class for registering custom taxonomies with sensible defaults for headless WordPress.

**Features:**
- Simplified taxonomy registration with minimal boilerplate
- Headless-friendly defaults
- REST API exposure enabled by default
- Hierarchical (category-style) by default
- Automatic label generation with locale support (English/Japanese)

**Basic Usage:**
```php
<?php
namespace MyTheme\Taxonomies;

use WackFoundation\Taxonomy\BaseTaxonomy;

class GenreTaxonomy extends BaseTaxonomy
{
    public static function taxonomyKey(): string
    {
        return 'genre';
    }

    public static function taxonomyLabel(): string
    {
        return 'ジャンル'; // Or 'Genre' for English
    }

    public function __construct()
    {
        $this->extra_args = [
            'rewrite' => ['slug' => 'genres'],
            'show_in_nav_menus' => true,
        ];
    }
}

// Register the taxonomy for specific post types
new GenreTaxonomy()->register(['post', 'article']);
```

**Non-hierarchical (tag-style) taxonomy:**
```php
<?php
class TagTaxonomy extends BaseTaxonomy
{
    public static function taxonomyKey(): string
    {
        return 'custom_tag';
    }

    public static function taxonomyLabel(): string
    {
        return 'カスタムタグ';
    }

    public function __construct()
    {
        // Override to make it non-hierarchical (tag-style)
        $this->hierarchical = false;

        $this->extra_args = [
            'rewrite' => ['slug' => 'tags'],
            'show_tagcloud' => true,
        ];
    }
}
```

**Label Generation:**
Labels are automatically generated based on the site's locale and taxonomy type:
- **Hierarchical taxonomies**: Use category-style labels
  - Japanese: "カテゴリー一覧", "カテゴリーを追加", etc.
  - English: "All Categories", "Add Category", etc.
- **Non-hierarchical taxonomies**: Use tag-style labels
  - Japanese: "すべてのタグ", "タグを追加", "人気のタグ", etc.
  - English: "All Tags", "Add Tag", "Popular Tags", etc.

The taxonomy label from `taxonomyLabel()` is automatically inserted into the templates.

**Customizing Labels:**
Override the `createLabels()` method in child classes. Use `buildLabelsFromTemplates()` for partial customization:
```php
<?php
protected function createLabels(): array
{
    $labels = $this->buildLabelsFromTemplates(static::taxonomyLabel());
    $labels['add_new_item'] = 'Create New'; // Override specific label
    $labels['search_items'] = 'Find';
    return $labels;
}
```

**Required Methods:**
- `taxonomyKey()`: Return the taxonomy slug (e.g., 'genre', 'product_tag')
- `taxonomyLabel()`: Return the singular label (e.g., 'Genre', 'ジャンル')
- `__construct()`: Initialize properties (hierarchical, extra_args, etc.)

**Customizable Properties:**
- `$hierarchical`: Whether hierarchical (category-style) or flat (tag-style) (default: `true`)
- `$show_in_rest`: REST API enabled (default: `true`)
- `$extra_args`: Additional `register_taxonomy()` arguments (default: `[]`)
  - Common usage: `rewrite`, `show_in_nav_menus`, `show_admin_column`, `show_tagcloud`, etc.

---

### Validation

#### BaseValidation

Abstract base class for implementing custom editor validation in Gutenberg.

**Purpose:**
Enforce content quality rules at the editor level (e.g., require featured image, enforce title length, validate custom fields).

**Features:**
- JavaScript-based validation in the block editor
- Custom error messages
- Pre-publish checks
- Integration with Gutenberg publish panel

**Usage:**
```php
<?php
namespace MyTheme\Validations;

use WackFoundation\Validation\BaseValidation;

class PostValidation extends BaseValidation
{
    protected string $handle = 'post-validation';
    protected string $script_file = 'validation.js';

    protected array $target_post_types = [
        'post',
        'article',
    ];

    protected function getScriptData(): array
    {
        return [
            'requiredFields' => ['title', 'excerpt', 'featured_image'],
            'minTitleLength' => 10,
            'maxTitleLength' => 60,
        ];
    }
}

// Register validation
new PostValidation();
```

**JavaScript validation example:**
```javascript
// validation.js
import { lockEditor } from '/app/themes/wack-foundation/src/Validation/assets/validation-lock-utility.js'; // Change path as needed

/**
 * Validate post title length
 */
const validateTitle = () => {
    const title = wp.data.select('core/editor').getEditedPostAttribute('title') || '';
    const config = validationConfig; // Passed from PHP via wp_localize_script

    lockEditor(
        title.length < config.minTitleLength,
        'title-length-lock',
        `Title must be at least ${config.minTitleLength} characters`
    );
};

/**
 * Validate featured image
 */
const validateFeaturedImage = () => {
    const featuredMedia = wp.data.select('core/editor').getEditedPostAttribute('featured_media');

    lockEditor(
        !featuredMedia,
        'featured-image-lock',
        'Featured image is required'
    );
};

/**
 * Run all validation checks
 */
const validate = () => {
    validateTitle();
    validateFeaturedImage();
};

/**
 * Initialize validation
 */
wp.domReady(() => {
    validate();
    wp.data.subscribe(validate);
});
```

**Methods to override:**
- `getTargetPostTypes()`: Define which post types to validate
- `getScriptData()`: Pass configuration to JavaScript
- `getScriptDependencies()`: Define JavaScript dependencies

**When to use:**
- Enforce required fields (featured image, excerpt, etc.)
- Validate title/content length
- Check custom field values
- Prevent publishing of incomplete content

## Killer Pads Users

If you previously relied on the Killer Pads project (https://github.com/kodansha/killer-pads), this parent theme fully replaces its intended optimization scope (dashboard reduction, editor hardening, security tightening). Do NOT install or activate Killer Pads when using WACK Foundation as a parent theme; running both would duplicate or conflict on the same WordPress hooks.

Not included here (you must implement separately if needed):
- Post revision limiting or disabling
- Autosave disabling

Those concerns are intentionally left out to avoid enforcing irreversible editorial constraints. Add them in a child theme or a small mu‑plugin if your workflow demands it.

Summary:
- Killer Pads: not required
- Revisions & autosave: unmanaged — handle manually if you need stricter control
