function openWithIframe() {
  const tab = window.open('about:blank', '_blank');
  const content = `
    <!DOCTYPE html>
    <html>
      <head><title>about:blank</title></head>
      <body>
        <iframe src="https://crazymath.centromariapolis.cl" width="100%" height="100%" style="border:none; position: absolute; top: 0; left: 0; right: 0; bottom: 0;"></iframe>
      </body>
    </html>
  `;
  tab.document.write(content);
  tab.document.close();
}
