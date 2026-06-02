<?php
/**
 * Arrow scaffold config.
 *
 * Copy this file to config.php and change the password before going live.
 * (config.php is gitignored; this example.php is the committed template.)
 */

// Shared admin password for the manage-*.php pages. CHANGE THIS.
if (!defined('ARROW_ADMIN_PASSWORD')) {
    define('ARROW_ADMIN_PASSWORD', 'change-me-please');
}

// Where lead emails from the Arrow funnel are delivered.
if (!defined('ARROW_LEAD_EMAIL')) {
    define('ARROW_LEAD_EMAIL', 'cass@discnxt.com');
}

// "From" address used for outbound mail (must be a domain you control).
if (!defined('ARROW_MAIL_FROM')) {
    define('ARROW_MAIL_FROM', 'noreply@discnxt.com');
}
