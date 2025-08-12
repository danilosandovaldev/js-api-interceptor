# Middleware Interceptor

Servidor proxy que intercepta y modifica respuestas de API en tiempo real.

## Instalación

```bash
npm install
```

## Uso

```bash
npm start
```

## Configuración

### Proxy Local
- Servidor: `http://localhost:443`
- Endpoint interceptado: `/habilidad/76.864.178-1`

### Intercepción Transparente
1. Ejecutar como administrador
2. Modificar `C:\Windows\System32\drivers\etc\hosts`:
   ```
   127.0.0.1 serv-plataformagenerica-dev.mercadopublico.cl
   ```

## Funcionalidades

- Intercepta respuestas específicas
- Modifica `payload.esHabil` a `true`
- Añade Bearer token automáticamente