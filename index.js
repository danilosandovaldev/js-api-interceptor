import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';

const app = express();
const PORT = 443; // Puerto HTTPS

// Proxy middleware que intercepta y modifica respuestas
const proxyMiddleware = createProxyMiddleware({
  target: 'URL_API',
  changeOrigin: true,
  pathRewrite: {
    '^/': '', // Sin prefijo
  },
  onProxyRes: (proxyRes, req, res) => {
    // Interceptar respuesta específica
    if (req.url.includes('/habilidad/76.864.178-1')) {
      let body = '';
      proxyRes.on('data', (chunk) => {
        body += chunk;
      });

      proxyRes.on('end', () => {
        try {
          const data = JSON.parse(body);
          // Modificar la respuesta
          if (data.payload) {
            data.payload.esHabil = true;
          }
          res.json(data);
        } catch (error) {
          res.status(500).json({ error: 'Error parsing response' });
        }
      });
    }
  },
  onProxyReq: (proxyReq, req, res) => {
    // Añadir Bearer token a todas las peticiones
    proxyReq.setHeader('Authorization', 'Bearer TOKEN_AQUI');
  }
});

app.use('/', proxyMiddleware);

app.listen(PORT, () => {
  console.log(`Proxy server running on http://localhost:${PORT}`);
  console.log(`Intercept URL: http://localhost:${PORT}/proxy/habilidad/76.864.178-1`);
});
