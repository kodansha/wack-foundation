<?php

namespace WackFoundation\Security;

/**
 * User enumeration disabler
 *
 * Closes the front-end paths through which WordPress discloses user names.
 * REST API access is handled separately by RestApiController.
 *
 * Key features:
 * - Returns 404 for author archives and author queries (/author/{name}/, /?author={id})
 * - Removes the users sitemap (/wp-sitemap-users-1.xml)
 * - Replaces the author display name in feeds with the site name
 *
 * Author requests are answered with the same response whether or not the user
 * exists, so the response cannot be used to probe for valid users.
 *
 * Example usage:
 * <code>
 * <?php
 * // Instantiate to enable the feature
 * new UserEnumerationDisabler();
 *
 * // To keep author archives, the users sitemap and feed authors in a child theme
 * add_filter('wack_user_enumeration_disabled', fn() => false);
 * ?>
 * </code>
 */
class UserEnumerationDisabler
{
    /**
     * Constructor
     *
     * Registers the hooks that close the user enumeration paths.
     */
    public function __construct()
    {
        // Must run before redirect_canonical() (priority 10), which discloses
        // the user slug by redirecting /?author={id} to /author/{name}/
        add_action('template_redirect', [$this, 'blockAuthorRequests'], 1);
        add_filter('wp_sitemaps_add_provider', [$this, 'removeUsersSitemap'], 10, 2);
        add_filter('the_author', [$this, 'replaceFeedAuthor']);
    }

    /**
     * Check if user enumeration paths should be disabled
     *
     * @return bool True if the paths should be disabled, false otherwise
     */
    protected function isDisabled(): bool
    {
        /**
         * Filter whether to disable the user enumeration paths
         *
         * @param bool $disabled Whether to disable the paths. Default true.
         */
        return apply_filters('wack_user_enumeration_disabled', true);
    }

    /**
     * Return 404 for any request that queries by author
     *
     * Checks the query variables instead of is_author(), because is_author() is
     * false for users that do not exist and would make the responses differ.
     *
     * @return void
     */
    public function blockAuthorRequests(): void
    {
        if (empty(get_query_var('author')) && (string) get_query_var('author_name') === '') {
            return;
        }

        if (!$this->isDisabled()) {
            return;
        }

        wp_die(
            esc_html__('Not found.', 'wack-foundation'),
            esc_html__('Not Found', 'wack-foundation'),
            ['response' => 404],
        );
    }

    /**
     * Remove the users provider from the core sitemaps
     *
     * @param mixed $provider Sitemap provider instance
     * @param string $name Sitemap provider name
     * @return mixed False for the users provider, the original value otherwise
     */
    public function removeUsersSitemap(mixed $provider, string $name): mixed
    {
        return $name === 'users' && $this->isDisabled() ? false : $provider;
    }

    /**
     * Replace the author display name in feeds with the site name
     *
     * The display name defaults to the login name, so it must not be exposed.
     *
     * @param string|null $display_name Author display name
     * @return string|null Site name in feeds, the original value otherwise
     */
    public function replaceFeedAuthor(?string $display_name): ?string
    {
        return is_feed() && $this->isDisabled() ? get_bloginfo('name') : $display_name;
    }
}
