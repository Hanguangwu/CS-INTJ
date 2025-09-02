// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded "><a href="前言.html"><strong aria-hidden="true">1.</strong> 前言</a></li><li class="chapter-item expanded affix "><li class="part-title">Architecture</li><li class="chapter-item expanded affix "><li class="part-title">System-Design</li><li class="chapter-item expanded "><a href="system-design/index.html"><strong aria-hidden="true">2.</strong> system-design</a></li><li><ol class="section"><li class="chapter-item expanded "><a href="system-design/0_computer_architecture.html"><strong aria-hidden="true">2.1.</strong> 0_computer_architecture</a></li><li class="chapter-item expanded "><a href="system-design/1_application_architecture.html"><strong aria-hidden="true">2.2.</strong> 1_application_architecture</a></li><li class="chapter-item expanded "><a href="system-design/2_design_requirements.html"><strong aria-hidden="true">2.3.</strong> 2_design_requirements</a></li><li class="chapter-item expanded "><a href="system-design/3_networking_basics.html"><strong aria-hidden="true">2.4.</strong> 3_networking_basics</a></li><li class="chapter-item expanded "><a href="system-design/4_tcp_and_udp.html"><strong aria-hidden="true">2.5.</strong> 4_tcp_and_udp</a></li><li class="chapter-item expanded "><a href="system-design/5_dns.html"><strong aria-hidden="true">2.6.</strong> 5_dns</a></li><li class="chapter-item expanded "><a href="system-design/6_http.html"><strong aria-hidden="true">2.7.</strong> 6_http</a></li><li class="chapter-item expanded "><a href="system-design/7_websockets.html"><strong aria-hidden="true">2.8.</strong> 7_websockets</a></li><li class="chapter-item expanded "><a href="system-design/8_api_paradigms.html"><strong aria-hidden="true">2.9.</strong> 8_api_paradigms</a></li><li class="chapter-item expanded "><a href="system-design/9_api_design.html"><strong aria-hidden="true">2.10.</strong> 9_api_design</a></li><li class="chapter-item expanded "><a href="system-design/10_caching.html"><strong aria-hidden="true">2.11.</strong> 10_caching</a></li><li class="chapter-item expanded "><a href="system-design/11_cdns.html"><strong aria-hidden="true">2.12.</strong> 11_cdns</a></li><li class="chapter-item expanded "><a href="system-design/12_proxies_and_load_balancing.html"><strong aria-hidden="true">2.13.</strong> 12_proxies_and_load_balancing</a></li><li class="chapter-item expanded "><a href="system-design/13_consistent_hashing.html"><strong aria-hidden="true">2.14.</strong> 13_consistent_hashing</a></li><li class="chapter-item expanded "><a href="system-design/14_sql.html"><strong aria-hidden="true">2.15.</strong> 14_sql</a></li><li class="chapter-item expanded "><a href="system-design/15_nosql.html"><strong aria-hidden="true">2.16.</strong> 15_nosql</a></li><li class="chapter-item expanded "><a href="system-design/16_replication_and_sharding.html"><strong aria-hidden="true">2.17.</strong> 16_replication_and_sharding</a></li><li class="chapter-item expanded "><a href="system-design/17_cap_theorem.html"><strong aria-hidden="true">2.18.</strong> 17_cap_theorem</a></li><li class="chapter-item expanded "><a href="system-design/18_object_storage.html"><strong aria-hidden="true">2.19.</strong> 18_object_storage</a></li><li class="chapter-item expanded "><a href="system-design/19_message_queues.html"><strong aria-hidden="true">2.20.</strong> 19_message_queues</a></li><li class="chapter-item expanded "><a href="system-design/20_map_reduce.html"><strong aria-hidden="true">2.21.</strong> 20_map_reduce</a></li><li class="chapter-item expanded "><a href="system-design/21_a_framework_for_system_design_interviews.html"><strong aria-hidden="true">2.22.</strong> 21_a_framework_for_system_design_interviews</a></li><li class="chapter-item expanded "><a href="system-design/22_back_of_the_envelope_estimation.html"><strong aria-hidden="true">2.23.</strong> 22_back_of_the_envelope_estimation</a></li><li class="chapter-item expanded "><a href="system-design/23_scale_from_zero_to_millions_of_users.html"><strong aria-hidden="true">2.24.</strong> 23_scale_from_zero_to_millions_of_users</a></li><li class="chapter-item expanded "><a href="system-design/24_design_a_rate_limiter.html"><strong aria-hidden="true">2.25.</strong> 24_design_a_rate_limiter</a></li><li class="chapter-item expanded "><a href="system-design/25_design_consistent_hashing.html"><strong aria-hidden="true">2.26.</strong> 25_design_consistent_hashing</a></li><li class="chapter-item expanded "><a href="system-design/26_design_a_key_value_store.html"><strong aria-hidden="true">2.27.</strong> 26_design_a_key_value_store</a></li><li class="chapter-item expanded "><a href="system-design/27_design_a_unique_id_generator_in_distributed_systems.html"><strong aria-hidden="true">2.28.</strong> 27_design_a_unique_id_generator_in_distributed_systems</a></li><li class="chapter-item expanded "><a href="system-design/28_design_a_url_shortener.html"><strong aria-hidden="true">2.29.</strong> 28_design_a_url_shortener</a></li><li class="chapter-item expanded "><a href="system-design/29_design_a_web_crawler.html"><strong aria-hidden="true">2.30.</strong> 29_design_a_web_crawler</a></li><li class="chapter-item expanded "><a href="system-design/30_design_a_notification_system.html"><strong aria-hidden="true">2.31.</strong> 30_design_a_notification_system</a></li><li class="chapter-item expanded "><a href="system-design/31_design_a_news_feed_system.html"><strong aria-hidden="true">2.32.</strong> 31_design_a_news_feed_system</a></li><li class="chapter-item expanded "><a href="system-design/32_design_a_chat_system.html"><strong aria-hidden="true">2.33.</strong> 32_design_a_chat_system</a></li><li class="chapter-item expanded "><a href="system-design/33_design_a_search_autocomplete_system.html"><strong aria-hidden="true">2.34.</strong> 33_design_a_search_autocomplete_system</a></li><li class="chapter-item expanded "><a href="system-design/34_design_youtube.html"><strong aria-hidden="true">2.35.</strong> 34_design_youtube</a></li><li class="chapter-item expanded "><a href="system-design/35_design_google_drive.html"><strong aria-hidden="true">2.36.</strong> 35_design_google_drive</a></li><li class="chapter-item expanded "><a href="system-design/36_proximity_service.html"><strong aria-hidden="true">2.37.</strong> 36_proximity_service</a></li><li class="chapter-item expanded "><a href="system-design/37_nearby_friends.html"><strong aria-hidden="true">2.38.</strong> 37_nearby_friends</a></li><li class="chapter-item expanded "><a href="system-design/38_google_maps.html"><strong aria-hidden="true">2.39.</strong> 38_google_maps</a></li><li class="chapter-item expanded "><a href="system-design/39_distributed_message_queue.html"><strong aria-hidden="true">2.40.</strong> 39_distributed_message_queue</a></li><li class="chapter-item expanded "><a href="system-design/40_metrics_monitoring_and_alerting_system.html"><strong aria-hidden="true">2.41.</strong> 40_metrics_monitoring_and_alerting_system</a></li><li class="chapter-item expanded "><a href="system-design/41_ad_click_event_aggregation.html"><strong aria-hidden="true">2.42.</strong> 41_ad_click_event_aggregation</a></li><li class="chapter-item expanded "><a href="system-design/42_hotel_reservation_system.html"><strong aria-hidden="true">2.43.</strong> 42_hotel_reservation_system</a></li><li class="chapter-item expanded "><a href="system-design/43_distributed_email_service.html"><strong aria-hidden="true">2.44.</strong> 43_distributed_email_service</a></li><li class="chapter-item expanded "><a href="system-design/44_s3_like_object_storage.html"><strong aria-hidden="true">2.45.</strong> 44_s3_like_object_storage</a></li><li class="chapter-item expanded "><a href="system-design/45_real_time_gaming_leaderboard.html"><strong aria-hidden="true">2.46.</strong> 45_real_time_gaming_leaderboard</a></li><li class="chapter-item expanded "><a href="system-design/46_payment_system.html"><strong aria-hidden="true">2.47.</strong> 46_payment_system</a></li><li class="chapter-item expanded "><a href="system-design/47_digital_wallet.html"><strong aria-hidden="true">2.48.</strong> 47_digital_wallet</a></li><li class="chapter-item expanded "><a href="system-design/48_stock_exchange.html"><strong aria-hidden="true">2.49.</strong> 48_stock_exchange</a></li></ol></li><li class="chapter-item expanded "><li class="part-title">Design Pattern</li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split("#")[0].split("?")[0];
        if (current_page.endsWith("/")) {
            current_page += "index.html";
        }
        var links = Array.prototype.slice.call(this.querySelectorAll("a"));
        var l = links.length;
        for (var i = 0; i < l; ++i) {
            var link = links[i];
            var href = link.getAttribute("href");
            if (href && !href.startsWith("#") && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The "index" page is supposed to alias the first chapter in the book.
            if (link.href === current_page || (i === 0 && path_to_root === "" && current_page.endsWith("/index.html"))) {
                link.classList.add("active");
                var parent = link.parentElement;
                if (parent && parent.classList.contains("chapter-item")) {
                    parent.classList.add("expanded");
                }
                while (parent) {
                    if (parent.tagName === "LI" && parent.previousElementSibling) {
                        if (parent.previousElementSibling.classList.contains("chapter-item")) {
                            parent.previousElementSibling.classList.add("expanded");
                        }
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                sessionStorage.setItem('sidebar-scroll', this.scrollTop);
            }
        }, { passive: true });
        var sidebarScrollTop = sessionStorage.getItem('sidebar-scroll');
        sessionStorage.removeItem('sidebar-scroll');
        if (sidebarScrollTop) {
            // preserve sidebar scroll position when navigating via links within sidebar
            this.scrollTop = sidebarScrollTop;
        } else {
            // scroll sidebar to current active section when navigating via "next/previous chapter" buttons
            var activeSection = document.querySelector('#sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        var sidebarAnchorToggles = document.querySelectorAll('#sidebar a.toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(function (el) {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define("mdbook-sidebar-scrollbox", MDBookSidebarScrollbox);
