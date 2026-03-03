const http = require('http');
const fs = require('fs');

// Complete HTML + improved CSS to match original site styling more closely
const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Simply Static - the best WordPress static site generator.</title>
    
    <!-- Google Font: Inter (very close to what the original likely uses) -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    
    <style>
        :root {
            --primary: #0066cc;       /* Main brand blue for buttons/links */
            --primary-dark: #0055aa;
            --text: #1e293b;
            --text-light: #475569;
            --bg-light: #f8fafc;
            --border: #e2e8f0;
            --shadow-sm: 0 1px 3px rgba(0,0,0,0.1);
            --shadow: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06);
            --radius: 8px;
        }

        * {
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', system-ui, -apple-system, sans-serif;
            line-height: 1.65;
            color: var(--text);
            background-color: #ffffff;
            margin: 0;
            font-size: 1.05rem;
        }

        h1, h2, h3, h4 {
            line-height: 1.2;
            margin-top: 0;
            color: var(--text);
        }

        h1 { font-size: 3.2rem; font-weight: 700; }
        h2 { font-size: 2.4rem; font-weight: 700; }
        h3 { font-size: 1.8rem; font-weight: 600; }
        h4 { font-size: 1.4rem; font-weight: 600; }

        p { margin: 1.2rem 0; color: var(--text-light); }

        a {
            color: var(--primary);
            text-decoration: none;
            font-weight: 500;
        }

        a:hover {
            color: var(--primary-dark);
            text-decoration: underline;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 1.5rem;
        }

        section {
            padding: 6rem 0;
        }

        .hero {
            text-align: center;
            background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
            padding: 8rem 1rem 6rem;
        }

        .hero h1 {
            margin-bottom: 1.5rem;
            max-width: 900px;
            margin-left: auto;
            margin-right: auto;
        }

        .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 2rem;
            margin-top: 3rem;
        }

        .feature {
            background: white;
            border: 1px solid var(--border);
            border-radius: var(--radius);
            padding: 2rem;
            box-shadow: var(--shadow-sm);
            transition: transform 0.15s ease, box-shadow 0.15s ease;
        }

        .feature:hover {
            transform: translateY(-4px);
            box-shadow: var(--shadow);
        }

        .pricing {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
            gap: 2.5rem;
            margin-top: 3rem;
        }

        .pricing-card {
            background: white;
            border: 1px solid var(--border);
            border-radius: var(--radius);
            padding: 2.5rem;
            box-shadow: var(--shadow);
        }

        .pricing-card h3 {
            margin-bottom: 1rem;
        }

        .btn {
            display: inline-block;
            background: var(--primary);
            color: white;
            font-weight: 600;
            padding: 0.9rem 1.8rem;
            border-radius: var(--radius);
            margin: 1rem 0.5rem 0 0;
            transition: background 0.2s;
        }

        .btn:hover {
            background: var(--primary-dark);
            text-decoration: none;
        }

        .btn-outline {
            background: transparent;
            border: 2px solid var(--primary);
            color: var(--primary);
        }

        .btn-outline:hover {
            background: var(--primary);
            color: white;
        }

        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
            gap: 2rem;
            text-align: center;
            margin: 3rem 0;
        }

        .stat-number {
            font-size: 3rem;
            font-weight: 700;
            color: var(--primary);
            margin-bottom: 0.5rem;
        }

        .testimonial {
            background: var(--bg-light);
            padding: 2rem;
            border-radius: var(--radius);
            margin-bottom: 2rem;
            border-left: 4px solid var(--primary);
        }

        .stars { color: #f59e0b; font-size: 1.4rem; margin-bottom: 1rem; }

        .logos-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
            gap: 1.5rem;
            margin-top: 3rem;
            opacity: 0.85;
        }

        .logo-placeholder {
            height: 60px;
            background: #e2e8f0;
            border-radius: 6px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 500;
            color: #64748b;
        }

        .cta-section {
            text-align: center;
            background: var(--bg-light);
            padding: 8rem 1rem;
        }

        footer {
            background: #0f172a;
            color: #cbd5e1;
            padding: 3rem 1rem 2rem;
            text-align: center;
            font-size: 0.95rem;
        }

        footer a {
            color: #94a3b8;
            margin: 0 1rem;
        }

        footer a:hover {
            color: white;
            text-decoration: underline;
        }

        @media (max-width: 768px) {
            h1 { font-size: 2.6rem; }
            h2 { font-size: 2rem; }
            section { padding: 4rem 0; }
            .hero { padding: 6rem 1rem 4rem; }
        }
    </style>
</head>
<body>

    <div class="container">

        <!-- Hero -->
        <section class="hero">
            <h1>Simply Static - the best WordPress static site generator.</h1>
            <p style="font-size: 1.3rem; max-width: 780px; margin: 0 auto 2rem;">With over 40,000 active users and over 1,400,000 downloads, Simply Static is the most popular static site generator for WordPress. It’s also trusted by industry-leading businesses.</p>
        </section>

        <!-- Features -->
        <section>
            <h2 style="text-align:center;">What is Static WordPress?</h2>
            <p style="text-align:center; max-width:800px; margin:0 auto 3rem;">WordPress powers your content. Static files power your site. The best of both worlds for the best results.</p>

            <div class="features-grid">
                <div class="feature"><h3>Performance</h3><p>Forget expensive hosting, complex caching setups, and countless performance plugins. Static WordPress delivers instant page loads from a global CDN.</p></div>
                <div class="feature"><h3>Security</h3><p>No database, no login page, no vulnerabilities. Static sites can’t be hacked the way traditional WordPress can. Rock-solid security by design.</p></div>
                <div class="feature"><h3>Zero Maintenance</h3><p>Stop updating plugins every day. Stop worrying about security patches. Focus on your content while Simply Static handles the technical stuff.</p></div>
                <div class="feature"><h3>Full Compatibility</h3><p>Keep using your favorite WordPress plugins – forms, SEO, page builders, and multilingual. Simply Static works with the tools you already love.</p></div>
            </div>
        </section>

        <!-- Pricing -->
        <section>
            <h2 style="text-align:center;">Choose your solution</h2>
            <p style="text-align:center;">Two products. Two different needs. Which one fits you?</p>
            <p style="text-align:center;"><a href="https://simplystatic.com/pricing/">Compare Studio vs Pro →</a></p>

            <div class="pricing">
                <div class="pricing-card">
                    <h3>Simply Static Pro</h3>
                    <p><strong>WordPress plugin for your own server</strong></p>
                    <p>For developers and agencies who want maximum control and profit margins.</p>
                    <a href="https://simplystatic.com/simply-static-pro/" class="btn">Get Simply Static Pro</a>

                    <h4 style="margin-top:2rem;">What you get:</h4>
                    <ul><li>WordPress Plugin</li><li>Deploy to any platform (GitHub, AWS, Netlify, etc.)</li><li>Static-friendly forms & search</li><li>Multilingual and Multisite support</li><li>Complete technical control</li></ul>

                    <h4>Perfect for:</h4>
                    <ul><li>Developers managing multiple client sites</li><li>Agencies with existing infrastructure</li><li>Technical users who want flexibility</li><li>Freelancers maximizing profit margins</li></ul>

                    <h4>Pricing:</h4>
                    <p>$99/year per site<br>$299/year unlimited sites</p>
                </div>

                <div class="pricing-card">
                    <h3>Simply Static Studio</h3>
                    <p>All-in-one managed WordPress hosting.</p>
                    <p>For businesses and content creators who want zero maintenance.</p>
                    <a href="https://static.studio/?signup=true" class="btn">Try Free for 7 Days – No Credit Card</a>

                    <h4 style="margin-top:2rem;">What you get:</h4>
                    <ul><li>Managed WordPress hosting</li><li>Static site hosting on global CDN</li><li>Automated backups & SSL</li><li>Everything from Simply Static Pro</li></ul>

                    <h4>Perfect for:</h4>
                    <ul><li>Businesses running 1-5 websites</li><li>Content creators who want simplicity</li><li>Anyone who doesn’t want to manage servers</li><li>Teams who value convenience over control</li></ul>

                    <h4>Pricing:</h4>
                    <p>From $15/month per site<br>Agency plans available</p>
                </div>
            </div>
        </section>

        <!-- Trust / Stats -->
        <section style="background:var(--bg-light);">
            <div class="container">
                <h2 style="text-align:center;">Trusted by developers, agencies, and businesses</h2>
                <p style="text-align:center; max-width:800px; margin:0 auto 2rem;">Trusted by over 40,000 developers, agencies, and businesses worldwide – from small businesses to big enterprises.</p>

                <div class="stats-grid">
                    <div><div class="stat-number">40k</div><div>Happy Users</div></div>
                    <div><div class="stat-number">1.5M</div><div>Downloads</div></div>
                    <div><div class="stat-number">4.5/5</div><div>User Rating</div></div>
                    <div><div class="stat-number">25+</div><div>Integrations</div></div>
                </div>

                <h3>Developers</h3><p>Fully automate Static WordPress and run an ultra-secure and fast blog or website from your local computer. You can even use WP-CLI to automate it.</p>
                <h3>Agencies</h3><p>Deliver outstanding websites to your clients while ensuring that they are performant, secure, and don’t need permanent maintenance.</p>
                <h3>Content Creators</h3><p>Publish your next article or newsletter issue from anywhere in the world, knowing it will be delivered to your visitors in milliseconds.</p>
            </div>
        </section>

        <!-- Testimonials -->
        <section>
            <h2 style="text-align:center;">Hear from our happy Simply Static users</h2>
            <p style="text-align:center; max-width:700px; margin:0 auto 3rem;">We helped thousands of people switch to Static WordPress. Read about their experience with us:</p>

            <div class="testimonial"><div class="stars">★★★★★</div><p>I was having many issues with malware, but it ultimately led me to this static solution for WordPress sites, and I’m enjoying this new approach to developing WordPress projects quickly and securely.</p><p><strong>Andre Esteves Perrone</strong><br>Developer & Instructor</p></div>

            <!-- Add the other testimonials similarly; shortened here for brevity -->
            <div class="testimonial"><div class="stars">★★★★★</div><p>The plugin setup was easy and works great out of the box. The documentation is good, and support is great if needed, too!</p><p><strong>Herbert Hoekstra</strong><br>WordPress Developer</p></div>
        </section>

        <!-- Plugins -->
        <section>
            <h2 style="text-align:center;">Simply Static works with your favorite plugins</h2>
            <p style="text-align:center;">We keep integrating new plugins with Simply Static to make it easier than ever before to run Static WordPress.</p>
            <div class="logos-grid">
                <div class="logo-placeholder">Elementor</div>
                <div class="logo-placeholder">WPForms</div>
                <div class="logo-placeholder">Yoast SEO</div>
                <div class="logo-placeholder">Polylang</div>
                <div class="logo-placeholder">WooCommerce</div>
                <!-- Add more placeholders or real <img> tags if you have URLs -->
            </div>
        </section>

        <!-- Final CTA -->
        <section class="cta-section">
            <h2>Ready to Make WordPress Fast, Secure, and Maintenance-Free?</h2>
            <p>Choose the solution that fits your needs and get started today.</p>
            <a href="https://simplystatic.com/simply-static-pro/" class="btn">Get Simply Static Pro</a>
            <a href="https://static.studio/?signup=true" class="btn">Try Simply Static Studio Free</a>
        </section>

    </div>

    <!-- Footer -->
    <footer>
        <div class="container">
            <p>
                <a href="https://simplystatic.com/blog/">Blog</a> |
                <a href="https://simplystatic.com/documentation/">Documentation</a> |
                <a href="https://simplystatic.com/pricing/">Pricing</a> |
                <a href="https://simplystatic.com/support/">Support</a> |
                <a href="https://simplystatic.com/privacy-policy/">Privacy Policy</a> |
                <a href="https://simplystatic.com/terms-of-service/">Terms of Service</a>
            </p>
            <p>© 2026 Simply Static. All rights reserved.</p>
        </div>
    </footer>

</body>
</html>
`;

// === Serve via local server ===
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(htmlContent);
});

server.listen(3000, () => {
    console.log('Server running → open http://localhost:3000 in your browser');
});

// === OR save to file (uncomment if preferred) ===
// fs.writeFileSync('simply-static-clone.html', htmlContent);
// console.log('File saved as simply-static-clone.html');