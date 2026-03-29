# Tactical Store — Ecommerce de Implementos Tácticos

Sistema fullstack de ecommerce premium para la venta de implementos tácticos en Ecuador. Desarrollado con arquitectura enterprise sobre Next.js, NestJS, Prisma y PostgreSQL.

---

## Índice

1. [Descripción del proyecto](#descripción-del-proyecto)
2. [Stack tecnológico](#stack-tecnológico)
3. [Actores del sistema](#actores-del-sistema)
4. [Requerimientos funcionales](#requerimientos-funcionales)
5. [Requerimientos no funcionales](#requerimientos-no-funcionales)
6. [Casos de uso](#casos-de-uso)
7. [Modelo de base de datos](#modelo-de-base-de-datos)
8. [Servicios externos](#servicios-externos)

---

## Descripción del proyecto

Tactical Store es una plataforma de ecommerce diseñada para la venta de implementos tácticos y de seguridad en Ecuador. El sistema permite a cualquier visitante explorar el catálogo de productos, y a clientes registrados realizar compras con envío a cualquier parte del país.

El negocio opera con un modelo directo al consumidor: el dueño gestiona todo desde un dashboard administrativo con control total sobre productos, inventario, órdenes y métricas financieras. Las notificaciones operativas (nuevas órdenes, stock bajo) llegan en tiempo real al dueño vía WhatsApp.

### Productos del catálogo

- Gorras tácticas (Policía, GOM, Cultura Física)
- Linternas
- Fundas para arma (Milbord derecha e izquierda, Muslera para Glock)
- Cordón metálico
- Portagorras
- Insignias y bichungas (por rango: Cabo 1ro, etc.)
- Cantimploras
- Pouches
- Sables red (gas)
- Llaveros
- Ligas
- Esposas (con llave incluida)
- Llaves Smith & Wesson
- Discos para arma
- Botas tácticas

---

## Stack tecnológico

| Capa | Tecnología | Versión | Rol |
|------|-----------|---------|-----|
| Frontend | Next.js | 14+ | SSR, catálogo, checkout, dashboard admin |
| Backend | NestJS | 10+ | API REST, guards, módulos de negocio |
| ORM | Prisma | 5+ | Acceso a BD, migraciones, type-safety |
| Base de datos | PostgreSQL | 16+ | Persistencia principal |
| Autenticación | JWT + bcrypt | — | Sesiones seguras, hashing de contraseñas |
| Email | Resend | — | Emails transaccionales al cliente |
| Notificaciones | Meta Cloud API (WhatsApp) | — | Alertas operativas al dueño |
| Imágenes | Cloudinary | — | Almacenamiento y optimización de fotos de productos |
| Deploy frontend | Vercel | — | CDN global, preview por branch |
| Deploy backend | Railway | — | Servidor NestJS + PostgreSQL en producción |

---

## Actores del sistema

### Visitante `GUEST`
Cualquier persona que accede al sitio sin cuenta registrada.

**Puede:**
- Ver el catálogo completo de productos
- Filtrar por categoría, precio y disponibilidad
- Ver el detalle de cada producto

**No puede:**
- Hacer pedidos especiales
- Agregar al carrito ni comprar
- Ver historial de órdenes

---

### Cliente `USER`
Visitante que completó el registro y está autenticado.

**Puede:**
- Todo lo que el visitante
- Hacer pedido especial vía WhatsApp cuando no hay stock o talla
- Agregar productos al carrito
- Realizar checkout con datos de envío a cualquier ciudad de Ecuador
- Ver y gestionar su historial de órdenes
- Editar su perfil (nombre, teléfono, ciudad)
- Participar en sorteos activos

---

### Administrador `ADMIN`
Dueño del negocio. Acceso exclusivo al dashboard administrativo.

**Puede:**
- CRUD completo de productos (nombre, descripción, imágenes, tallas, precios, stock)
- Configurar precio de costo y precio de venta por producto
- Configurar umbral de alerta de stock bajo por producto
- Gestionar órdenes y actualizar su estado (Pendiente → Procesando → Enviado → Entregado)
- Ver métricas financieras: ventas totales, ingresos brutos, ganancia neta real
- Filtrar reportes por período: hoy, semana, mes, rango personalizado
- Ver ranking de productos más rentables (por ganancia neta)
- Gestionar sorteos: crear, cerrar y ejecutar el sorteo aleatorio
- Crear y administrar cupones de descuento
- Ver log de notificaciones enviadas

---

### Sistema `SYSTEM`
Actor interno. Ejecuta lógica automática en el backend sin intervención humana.

**Ejecuta:**
- Descuento de stock al confirmar una orden
- Envío de notificación WhatsApp al dueño ante nueva orden
- Verificación de umbral de stock y envío de alerta WhatsApp (una sola vez por cruce de umbral)
- Envío de email de confirmación al cliente al crear la orden
- Registro automático de clientes elegibles en sorteos activos
- Cálculo de ganancia neta por orden y por período

---

## Requerimientos funcionales

### RF-01 — Catálogo público
Cualquier visitante puede ver el catálogo de productos sin necesidad de cuenta. Incluye grid de productos, filtros por categoría, disponibilidad y precio, y vista de detalle con galería de imágenes.

**Prioridad:** Alta

---

### RF-02 — Ficha de producto
Cada producto muestra: nombre, descripción, imágenes, precio de venta, stock disponible, variantes de talla y color disponibles.

**Prioridad:** Alta

---

### RF-03 — Pedido especial
Si el stock de un producto es 0 o una talla específica no está disponible, el cliente autenticado puede hacer clic en "Hacer pedido especial". Se abre WhatsApp con un mensaje prellenado con el nombre del producto y variante solicitada.

**Prioridad:** Media

---

### RF-04 — Badge de stock bajo
Cuando el stock de un producto está por debajo del umbral configurado, el catálogo muestra el badge "Últimas X unidades" visible al cliente.

**Prioridad:** Media

---

### RF-05 — Registro de usuarios
El visitante puede crear una cuenta con: nombre, apellido, email, teléfono y ciudad (selector País → Provincia → Ciudad). La contraseña se almacena como hash bcrypt.

**Prioridad:** Alta

---

### RF-06 — Autenticación
El usuario puede iniciar sesión con email y contraseña. El sistema emite un JWT con expiración de 7 días almacenado en cookie httpOnly.

**Prioridad:** Alta

---

### RF-07 — Recuperación de contraseña
El usuario puede solicitar un email de recuperación de contraseña ingresando su email registrado.

**Prioridad:** Media

---

### RF-08 — Roles de acceso
El sistema diferencia tres roles: GUEST, USER y ADMIN. Las rutas del dashboard admin están protegidas por RolesGuard. Un cliente autenticado no puede acceder al panel admin aunque conozca la URL.

**Prioridad:** Alta

---

### RF-09 — Carrito y checkout
El cliente autenticado puede agregar productos al carrito y proceder al checkout en máximo 3 pasos:
1. Confirmar productos y cantidades
2. Datos de envío (pre-llenados desde el perfil, editables)
3. Selección de método de pago y confirmación

El sistema filtra los métodos de pago disponibles según el tipo de entrega:
- Envíos dentro de Loja: transferencia bancaria o efectivo en local
- Envíos fuera de Loja: transferencia bancaria o tarjeta de crédito
- Retiro en local: transferencia bancaria o efectivo

**Prioridad:** Alta

---

### RF-10 — Descuento de stock automático
Al confirmar una orden, el sistema descuenta automáticamente el stock de la variante y del producto padre.

**Prioridad:** Alta

---

### RF-11 — Email de confirmación al cliente
Al crear una orden, el cliente recibe un email con el resumen de su compra, número de orden y datos de envío registrados.

**Prioridad:** Alta

---

### RF-12 — Historial de órdenes del cliente
El cliente puede ver el listado y detalle de todas sus órdenes con su estado actual desde su perfil.

**Prioridad:** Media

---

### RF-13 — Edición de perfil
El cliente puede actualizar su nombre, apellido, teléfono y ciudad desde su perfil. El cambio de contraseña requiere ingresar la contraseña actual.

**Prioridad:** Media

---

### RF-14 — Notificación WhatsApp — nueva orden
Al generarse una orden confirmada, el sistema envía automáticamente un mensaje WhatsApp al dueño con: número de orden, nombre del cliente, productos comprados, total y ciudad de envío.

**Prioridad:** Alta

---

### RF-15 — Notificación WhatsApp — stock bajo
Cuando el stock de un producto llega al umbral configurado, el sistema envía una alerta WhatsApp al dueño con el nombre del producto y el stock actual. La alerta se envía una única vez por cruce de umbral y se resetea cuando el admin repone stock.

**Prioridad:** Alta

---

### RF-16 — CRUD de productos
El administrador puede crear, editar, desactivar y listar productos con: nombre, descripción, categoría, imágenes, variantes de talla y color, precio de venta, precio de costo, stock inicial y umbral de alerta de stock bajo.

**Prioridad:** Alta

---

### RF-17 — Gestión de órdenes
El administrador puede ver todas las órdenes, filtrarlas por estado y actualizar su estado. Al cambiar el estado, el sistema puede notificar al cliente por email.

**Prioridad:** Alta

---

### RF-18 — Dashboard financiero
El administrador puede ver métricas financieras con filtros por período:
- Total de ingresos brutos (suma de `Order.total`)
- Ganancia neta real: `(salePrice − costPrice) × quantity` por cada OrderItem
- Ranking de productos más rentables
- Cantidad de órdenes completadas vs. pendientes

**Prioridad:** Media

---

### RF-19 — Gestión de sorteos
El administrador puede crear sorteos definiendo: producto premio, condición de participación (cualquier compra o compra mínima), y fecha de cierre. El sistema registra automáticamente a los clientes elegibles. El admin ejecuta el sorteo desde el dashboard y el sistema selecciona un ganador aleatorio.

**Prioridad:** Media

---

### RF-20 — Cupones de descuento
El administrador puede crear cupones con: código, tipo (porcentaje o valor fijo), monto mínimo de orden, límite de usos y fecha de expiración. El cliente aplica el código en el checkout.

**Prioridad:** Baja

---

## Requerimientos no funcionales

### RNF-01 — Rendimiento
El catálogo debe cargar en menos de 2 segundos en una conexión de 10 Mbps. Estrategia: SSR con Next.js, imágenes en formato WebP con lazy loading vía Next Image, y queries optimizadas con índices en Prisma.

### RNF-02 — Seguridad de contraseñas
Las contraseñas se almacenan hasheadas con bcrypt (mínimo 10 rounds). El campo `passwordHash` se excluye explícitamente en todos los DTOs de respuesta de la API.

### RNF-03 — Autenticación segura
JWT con expiración de 7 días. Refresh token en cookie httpOnly. El campo `costPrice` de los productos nunca se incluye en respuestas de endpoints públicos.

### RNF-04 — Protección de rutas admin
Todas las rutas del dashboard admin están protegidas por `RolesGuard` a nivel de NestJS. Un usuario con rol USER recibe 403 Forbidden aunque conozca la URL.

### RNF-05 — HTTPS obligatorio
Toda comunicación entre cliente y servidor va sobre HTTPS en producción. Vercel y Railway lo gestionan automáticamente.

### RNF-06 — Arquitectura modular
El backend sigue arquitectura modular de NestJS: un módulo por dominio (auth, users, products, orders, notifications, raffles, coupons, geo). Facilita el mantenimiento y la incorporación de nuevos desarrolladores.

### RNF-07 — Migraciones controladas
El schema de base de datos se gestiona exclusivamente a través de migraciones de Prisma (`prisma migrate dev` / `prisma migrate deploy`). Ninguna modificación manual a la base de datos.

### RNF-08 — Variables de entorno
Todas las credenciales y configuraciones sensibles (DATABASE_URL, JWT_SECRET, WHATSAPP_TOKEN, RESEND_API_KEY, CLOUDINARY_SECRET) viven en variables de entorno. Nunca hardcodeadas en el código.

### RNF-09 — Responsive mobile-first
El sitio es funcional en pantallas desde 320px. El checkout no supera 3 pasos para minimizar el abandono de carrito.

### RNF-10 — Disponibilidad
Uptime mínimo del 99% usando Vercel (frontend) y Railway (backend + PostgreSQL). Ambos servicios tienen SLA que cumplen este requisito en sus planes básicos.

### RNF-11 — Integridad histórica
Los datos de órdenes son inmutables una vez creadas. `OrderItem` guarda snapshot de `productName`, `salePrice` y `costPrice` al momento de la compra. Los cambios futuros en precios o nombres de productos no afectan el historial financiero.

---

## Casos de uso

### UC-01 — Ver y filtrar catálogo
**Actor:** Visitante / Cliente
**Precondición:** Ninguna. El catálogo es público.

**Flujo principal:**
1. El usuario entra al sitio y ve el grid de productos.
2. Aplica filtros: categoría, precio, disponibilidad.
3. Hace clic en un producto y ve su detalle con galería e información completa.
4. Si no hay stock o talla disponible, ve el badge "Agotado" o "Sin talla disponible".

**Postcondición:** El usuario visualizó los productos deseados.

---

### UC-02 — Registrarse
**Actor:** Visitante
**Precondición:** El visitante no tiene cuenta.

**Flujo principal:**
1. Hace clic en "Registrarse".
2. Ingresa: nombre, apellido, email, teléfono, contraseña.
3. Selecciona su ciudad mediante selector País → Provincia → Ciudad.
4. El sistema valida que el email no exista y crea la cuenta.
5. El sistema emite JWT y redirige al catálogo.

**Flujo alterno:** Si el email ya existe, se muestra error y se ofrece iniciar sesión o recuperar contraseña.

---

### UC-03 — Realizar una compra
**Actor:** Cliente autenticado
**Precondición:** El cliente está autenticado y el producto tiene stock.

**Flujo principal:**
1. Agrega producto(s) al carrito seleccionando variante (talla/color).
2. Inicia checkout — Paso 1: confirma productos y cantidades.
3. Paso 2: revisa y edita datos de envío (pre-llenados desde su perfil).
4. El sistema muestra los métodos de pago disponibles según el tipo de entrega:
   - Si selecciona "Retiro en local" → efectivo o transferencia
   - Si selecciona "Envío dentro de Loja" → efectivo o transferencia
   - Si selecciona "Envío fuera de Loja" → transferencia o tarjeta de crédito
5. Paso 3: selecciona método de pago disponible, aplica cupón opcional.
6. Confirma la orden.
7. Si pagó con tarjeta, el sistema procesa el pago vía Stripe.
8. El sistema: descuenta stock, genera número de orden, crea registro en BD.
9. El sistema envía email de confirmación al cliente.
10. El sistema envía notificación WhatsApp al administrador.
11. El sistema evalúa si el cliente califica para algún sorteo activo y lo registra.

**Flujo alterno:** Si el stock se agota entre que el usuario agrega al carrito y confirma, se muestra error y se actualiza el carrito.

**Postcondición:** Orden creada, stock actualizado, notificaciones enviadas.

---

### UC-04 — Hacer pedido especial
**Actor:** Cliente autenticado
**Precondición:** El producto no tiene stock o no hay talla disponible.

**Flujo principal:**
1. El cliente ve el badge "Agotado" o "Sin talla disponible" en el producto.
2. Hace clic en "Hacer pedido especial".
3. Se abre WhatsApp con mensaje prellenado: nombre del producto, variante solicitada y datos del cliente.
4. El cliente envía el mensaje directamente al dueño.

---

### UC-05 — Gestionar productos
**Actor:** Administrador
**Precondición:** Admin autenticado en el dashboard.

**Flujo principal:**
1. Admin accede a "Productos" en el dashboard.
2. Puede crear producto: nombre, descripción, categoría, imágenes, variantes de talla/color, precio de venta, precio de costo, stock inicial, umbral de alerta.
3. Puede editar cualquier campo de un producto existente.
4. Puede desactivar un producto (soft delete): desaparece del catálogo pero conserva historial en órdenes.

---

### UC-06 — Recibir alerta de stock bajo
**Actor:** Administrador / Sistema
**Precondición:** Un producto tiene umbral de alerta configurado y `lowStockAlertSent = false`.

**Flujo principal:**
1. Se confirma una venta y el stock del producto desciende.
2. El sistema compara `stockQty` con `lowStockThreshold`.
3. Si `stockQty <= lowStockThreshold` y `lowStockAlertSent = false`:
   - El sistema envía WhatsApp al admin con nombre del producto y stock actual.
   - El sistema establece `lowStockAlertSent = true`.
4. El dashboard muestra badge rojo en el producto afectado.

**Regla de negocio:** La alerta se envía una sola vez por cruce de umbral. Se resetea (`lowStockAlertSent = false`) cuando el admin actualiza el stock por encima del umbral.

---

### UC-07 — Gestionar órdenes
**Actor:** Administrador
**Precondición:** Admin autenticado. Existen órdenes en el sistema.

**Flujo principal:**
1. Admin accede a "Órdenes" en el dashboard.
2. Ve listado de órdenes con filtros por estado, fecha y ciudad.
3. Abre el detalle de una orden: cliente, productos comprados, datos de envío, total pagado.
4. Actualiza el estado de la orden (ej: Procesando → Enviado).

---

### UC-08 — Ver métricas financieras
**Actor:** Administrador
**Precondición:** Admin autenticado. Existen órdenes completadas.

**Flujo principal:**
1. Admin accede a "Reportes" en el dashboard.
2. Selecciona período: hoy / esta semana / este mes / rango personalizado.
3. El sistema calcula y muestra:
   - Total de ingresos brutos del período.
   - Ganancia neta real: `(salePrice − costPrice) × quantity` sumado de todos los OrderItems del período.
   - Cantidad de órdenes completadas.
   - Ranking de productos más rentables.

---

### UC-09 — Crear y ejecutar sorteo
**Actor:** Administrador
**Precondición:** Existe al menos un producto activo.

**Flujo principal:**
1. Admin crea sorteo: define producto premio, condición (cualquier compra o monto mínimo), fecha de cierre y descripción pública.
2. El sistema registra automáticamente a los clientes elegibles conforme realizan compras.
3. Al llegar la fecha de cierre, el admin hace clic en "Ejecutar sorteo".
4. El sistema selecciona un ganador aleatorio entre los participantes registrados.
5. El sistema registra al ganador en `Raffle.winnerId` y cierra el sorteo (`status = DRAWN`).
6. El admin notifica al ganador por WhatsApp manualmente.

---

## Modelo de base de datos

### Tablas y responsabilidad

| Tabla | Responsabilidad |
|-------|----------------|
| `Country` | Catálogo de países. Solo Ecuador activo por ahora. Preparado para internacionalización. |
| `Province` | 24 provincias del Ecuador vinculadas a un país. |
| `City` | Ciudades vinculadas a cada provincia. Usadas en perfiles de usuario y datos de envío. |
| `User` | Usuarios del sistema: clientes y administradores. Diferenciados por campo `role`. |
| `Category` | Clasificación de productos (Gorras, Linternas, Fundas, etc.). |
| `Product` | Productos del catálogo con precios de venta y costo, stock y umbrales de alerta. |
| `ProductVariant` | Variantes de talla y color por producto, cada una con su propio stock. |
| `ProductImage` | URLs de imágenes por producto con control de orden y foto principal. |
| `PaymentMethod` | Métodos de pago activos del negocio (bancos para transferencia, configuración de tarjeta). |
| `BankAccount` | Cuentas bancarias disponibles para transferencias. |
| `Order` | Órdenes de compra. Inmutables una vez creadas. Contiene snapshot de datos de envío y método de pago. |
| `OrderItem` | Líneas de producto dentro de cada orden con snapshot de precios al momento de compra. |
| `Coupon` | Cupones de descuento con control de uso, vigencia y tipo (porcentaje o valor fijo). |
| `Notification` | Log auditable de alertas enviadas por WhatsApp al administrador. |
| `Raffle` | Sorteos con producto premio, condición de participación y ganador. |
| `RaffleEntry` | Participantes registrados en cada sorteo, vinculados a la orden que los calificó. |

### Normalización

El modelo cumple la Tercera Forma Normal (3FN):

- **1FN:** Todos los campos son atómicos. Las tallas están en `ProductVariant` (no como lista en `Product`). Las imágenes están en `ProductImage` (no como URLs concatenadas).
- **2FN:** Todos los campos dependen completamente de la PK de su tabla.
- **3FN:** No hay dependencias transitivas. El nombre de categoría vive en `Category`, no en `Product`.

Las desnormalizaciones son intencionales y documentadas:
- `OrderItem` guarda snapshot de `productName`, `salePrice` y `costPrice` para garantizar integridad histórica de reportes financieros.
- `Order` guarda snapshot de datos de envío para que cambios futuros en el perfil del cliente no alteren órdenes pasadas.
- `Order.couponCode` guarda el código del cupón como string para preservar el dato histórico aunque el cupón sea eliminado después.

### Relaciones clave

```
Country  1──N  Province  1──N  City  1──N  User
                                      City  1──N  Order
User     1──N  Order     1──N  OrderItem  N──1  ProductVariant
Product  1──N  ProductVariant
Product  1──N  ProductImage
Product  1──N  OrderItem
PaymentMethod  1──N  BankAccount
PaymentMethod  1──N  Order
Raffle   1──N  RaffleEntry  N──1  User
Order    1──N  RaffleEntry
```

---

## Métodos de pago

El sistema soporta los siguientes métodos de pago según el tipo de entrega:

| Método de pago | Disponible para | Descripción |
|----------------|-----------------|-------------|
| **Transferencia bancaria** | Envíos fuera de Loja / Retiro en local | El cliente transfiere a una de las cuentas configuradas. El sistema muestra los datos bancarios en el checkout. |
| **Tarjeta de crédito** | Envíos fuera de la ciudad de Loja | Procesado vía pasarela de pagos (Stripe). Solo disponible para entregas que no sean en la ciudad de Loja. |
| **Efectivo** | Retiro en local | Pago en efectivo al momento de retirar el pedido en la tienda física. |

### Reglas de negocio de pago

- Los envíos **dentro de la ciudad de Loja** solo permiten: transferencia bancaria o efectivo en local.
- Los envíos **fuera de la ciudad de Loja** permiten: transferencia bancaria o tarjeta de crédito.
- El sistema guarda el método de pago seleccionado en la orden para auditoría.

---

## Servicios externos

| Servicio | Uso | Plan gratuito | Cuándo se paga |
|----------|-----|--------------|----------------|
| Meta Cloud API (WhatsApp) | Notificaciones al dueño (nueva orden, stock bajo) | ~$0 para volumen pequeño (~$0.003/msg utility) | Solo si supera miles de mensajes/mes |
| Resend | Emails transaccionales al cliente | 3,000 emails/mes | $20/mes a partir de 3,000+ emails |
| Cloudinary | Almacenamiento de imágenes de productos | 25 GB almacenamiento | Según consumo de almacenamiento y transformaciones |
| Stripe | Procesamiento de pagos con tarjeta de crédito | $0 para primeros $1,000/mes | 2.9% + $0.30 por transacción después |
| Vercel | Deploy del frontend Next.js | Incluye dominio y CDN | Plan Pro si se necesita más ancho de banda |
| Railway | Deploy del backend NestJS + PostgreSQL | $5 crédito mensual | ~$5–$10/mes en uso real |

---

*Documento generado durante la fase de ingeniería de software. Versión 1.0.*
