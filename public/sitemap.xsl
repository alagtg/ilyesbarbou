<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:html="http://www.w3.org/TR/REC-html40"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes" />
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Sitemap — Ilyes Barbou Portfolio</title>
        <link rel="icon" type="image/png" href="/assets/aistudio/SIGN_GMAIL_cae0fec5.png" />
        <style type="text/css">
          :root {
            color-scheme: dark;
          }
          * {
            box-sizing: border-box;
          }
          body {
            margin: 0;
            min-height: 100vh;
            background: #212428;
            color: #f4f5f6;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
            padding: 32px 16px 56px;
            -webkit-font-smoothing: antialiased;
          }
          .wrap {
            max-width: 960px;
            margin: 0 auto;
          }
          .topbar {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            margin-bottom: 28px;
            padding-bottom: 20px;
            border-bottom: 1px solid #2f343b;
          }
          .back-btn {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 10px 18px;
            border-radius: 10px;
            background: #ba956e;
            color: #121417;
            font-size: 13px;
            font-weight: 700;
            text-decoration: none;
            transition: background 0.15s ease, transform 0.15s ease;
          }
          .back-btn:hover {
            background: #cca982;
            transform: translateY(-1px);
          }
          .eyebrow {
            margin: 0 0 6px;
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.16em;
            text-transform: uppercase;
            color: #ba956e;
          }
          h1 {
            margin: 0;
            font-size: clamp(24px, 4vw, 34px);
            letter-spacing: -0.02em;
            color: #ffffff;
          }
          .subtitle {
            margin: 10px 0 0;
            font-size: 14px;
            line-height: 1.5;
            color: #9da5b1;
          }
          .count {
            display: inline-block;
            margin-top: 12px;
            padding: 4px 10px;
            border-radius: 8px;
            border: 1px solid #2f343b;
            background: #1a1d21;
            font-size: 12px;
            color: #c4cfde;
          }
          .card {
            margin-top: 24px;
            overflow-x: auto;
            border-radius: 16px;
            border: 1px solid #2f343b;
            background: #1c1f23;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
            font-size: 14px;
          }
          thead th {
            padding: 14px 18px;
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: #ba956e;
            background: #16191d;
            border-bottom: 1px solid #2f343b;
          }
          tbody td {
            padding: 14px 18px;
            border-bottom: 1px solid #262a31;
            color: #c4cfde;
          }
          tbody tr:last-child td {
            border-bottom: 0;
          }
          tbody tr:hover {
            background: #23272d;
          }
          .url-link {
            color: #f4f5f6;
            font-weight: 600;
            text-decoration: none;
            word-break: break-all;
          }
          .url-link:hover {
            color: #ba956e;
            text-decoration: underline;
            text-underline-offset: 3px;
          }
          .mono {
            font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
            font-size: 12px;
            white-space: nowrap;
          }
          .footer {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin-top: 24px;
            font-size: 12px;
            color: #878e99;
          }
        </style>
      </head>
      <body>
        <div class="wrap">
          <div class="topbar">
            <div>
              <p class="eyebrow">XML Sitemap</p>
              <h1>Ilyes Barbou — Portfolio</h1>
              <p class="subtitle">
                Complete index of public pages available for search engines and visitors.
              </p>
              <span class="count">
                <xsl:value-of select="count(sitemap:urlset/sitemap:url)" /> indexed pages
              </span>
            </div>
            <a class="back-btn" href="/">
              <span aria-hidden="true">&#8592;</span>
              <span>Back to site / Retour au site</span>
            </a>
          </div>

          <div class="card">
            <table>
              <thead>
                <tr>
                  <th>Page URL</th>
                  <th>Priority</th>
                  <th>Change Freq.</th>
                  <th>Last Modified</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:urlset/sitemap:url">
                  <tr>
                    <td>
                      <xsl:variable name="itemURL">
                        <xsl:value-of select="sitemap:loc" />
                      </xsl:variable>
                      <a class="url-link" href="{$itemURL}">
                        <xsl:value-of select="sitemap:loc" />
                      </a>
                    </td>
                    <td class="mono">
                      <xsl:value-of select="concat(sitemap:priority * 100, '%')" />
                    </td>
                    <td class="mono">
                      <xsl:value-of select="sitemap:changefreq" />
                    </td>
                    <td class="mono">
                      <xsl:value-of select="sitemap:lastmod" />
                    </td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </div>

          <div class="footer">
            <span>© 2026 Ilyes Barbou. All rights reserved.</span>
            <a class="back-btn" href="/">
              <span aria-hidden="true">&#8592;</span>
              <span>Return to Portfolio</span>
            </a>
          </div>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
