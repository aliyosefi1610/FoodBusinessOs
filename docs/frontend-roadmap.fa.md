# نقشه راه فرانت‌اند FoodBusinessOS بر اساس Backend

این سند مبنای توسعه فرانت‌اند از این به بعد است. منبع حقیقت، سورس و مستندات Backend در مسیر زیر است:

```text
/Users/ali/Documents/BackEnd/Restaurant Erp
```

## وضعیت واقعی Backend

بر اساس مستندات و سورس فعلی Backend، این بخش‌ها برای اتصال فرانت آماده‌اند:

| حوزه | وضعیت | نکته فرانت |
| --- | --- | --- |
| Core/Foundation | آماده | health، context و module catalog |
| Persistence | آماده | PostgreSQL و migrationها آماده‌اند |
| Identity/ACL | MVP آماده | login، refresh، logout، permissions، create user |
| Subscription/Module Licensing | آماده | plans، current subscription، فعال/غیرفعال کردن module |
| Menu Engine | آماده | category، product، variant، modifier، topping، combo، branch menu |
| Inventory | آماده | item، category، unit، conversion، warehouse، supplier، receipt، adjustment، snapshot، ledger |
| Recipe Costing | آماده | recipe، ingredient، modifier cost، product cost، combo cost، recalculation |
| Sales/POS | آماده برای MVP API | order draft، add item، submit، pay، idempotency |
| Cash Flow | آماده برای MVP API | cash box، transaction، bank account، transfer، reconciliation، adjustment |

نکته: فایل `frontend-integration-guide.fa.md` در بخش Sales قدیمی است. سورس فعلی Backend endpointهای Sales و Cash Flow را دارد؛ بنابراین roadmap فرانت باید Sales/Cash Flow را بعد از Recipe Costing وارد فاز اجرا کند.

## قرارداد عمومی API

```text
Base URL: http://localhost:5089
API Prefix: /api/v1
Scalar: http://localhost:5089/scalar
```

Headerهای عمومی:

```http
Authorization: Bearer <accessToken>
Content-Type: application/json
x-branch-id: <branchId>
```

`tenantId` بعد از login از JWT خوانده می‌شود، ولی در login و refresh داخل body ارسال می‌شود.

## فاز 1: زیرساخت اتصال فرانت به Backend

هدف: فرانت از حالت mock خارج شود و یک لایه API واقعی، قابل تست و قابل توسعه داشته باشد.

### کارها

- تعریف `environment` برای `apiBaseUrl`.
- ساخت `ApiClient` مرکزی با prefix `/api/v1`.
- ساخت error normalizer برای `400`, `401`, `403`, `404`, `409`, `500`.
- ساخت auth store برای `accessToken`, `refreshToken`, `tenantId`, `userId`, `email`, `displayName`.
- افزودن interceptor برای `Authorization`.
- افزودن interceptor یا wrapper برای refresh خودکار بعد از `401`.
- افزودن branch context و ارسال `x-branch-id`.
- ساخت route guard بر اساس permission و module access.
- ساخت module/license store بر اساس `/modules`, `/tenants/{tenantId}/modules`, `/subscriptions/current`.

### Definition of Done

- هیچ صفحه عملیاتی به mock ثابت وابسته نباشد.
- همه درخواست‌ها از یک مسیر مرکزی عبور کنند.
- خطاهای business با `errors` در فرم‌ها و toastها نمایش داده شوند.
- کاربر بدون token به صفحات protected دسترسی نداشته باشد.

## فاز 2: Login و Bootstrap

### APIها

- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh`
- `POST /api/v1/auth/logout`
- `GET /api/v1/context`
- `GET /api/v1/identity/me/permissions`
- `GET /api/v1/modules`
- `GET /api/v1/tenants/{tenantId}/modules`
- `GET /api/v1/subscriptions/current`

### صفحات/کامپوننت‌ها

- صفحه Login واقعی.
- مدیریت session و logout.
- bootstrap app بعد از login.
- ساخت sidebar بر اساس permissions و moduleهای فعال.
- نمایش Access Denied و Upgrade Required.

### Definition of Done

- login واقعی با token کار کند.
- refresh token rotation پشتیبانی شود.
- sidebar آیتم‌های بدون permission/license را نشان ندهد.
- خروج، refresh token را revoke کند.

## فاز 3: Subscription و Module Licensing

### APIها

- `GET /api/v1/plans`
- `POST /api/v1/plans`
- `GET /api/v1/subscriptions/current`
- `POST /api/v1/subscriptions`
- `GET /api/v1/tenants/{tenantId}/modules`
- `POST /api/v1/tenants/{tenantId}/modules/{code}/enable`
- `POST /api/v1/tenants/{tenantId}/modules/{code}/disable`
- `GET /api/v1/subscriptions/features/{code}/limit`
- `GET /api/v1/modules/{code}/access`

### صفحات

- Plan list و مقایسه پلن‌ها.
- Current subscription.
- Tenant modules management.
- Module access status در UI.

### Definition of Done

- مدیر بتواند plan جاری و moduleهای فعال را ببیند.
- enable/disable module با بازخوانی sidebar و guardها هماهنگ باشد.

## فاز 4: Menu Engine

### APIها

- `GET/POST /api/v1/menu/categories`
- `PUT/DELETE /api/v1/menu/categories/{id}`
- `GET/POST /api/v1/menu/products`
- `PUT/DELETE /api/v1/menu/products/{id}`
- `POST /api/v1/menu/products/{id}/variants`
- `POST /api/v1/menu/products/{id}/modifiers`
- `POST /api/v1/menu/products/{id}/toppings`
- `PUT /api/v1/menu/products/{id}/price`
- `PUT /api/v1/menu/products/{id}/availability`
- `POST /api/v1/menu/combos`
- `GET /api/v1/menu/branch/{branchId}`

### صفحات

- Categories list/form.
- Products list/form.
- Product details با tabs برای variants, modifiers, toppings, branch price, availability.
- Combos list/form.
- Branch menu preview.

### Definition of Done

- CRUD دسته‌بندی و محصول واقعی باشد.
- قیمت و availability در سطح شعبه ذخیره شود.
- branch menu preview از API خوانده شود.

## فاز 5: Inventory

### APIها

- `GET/POST /api/v1/inventory/items`
- `POST /api/v1/inventory/categories`
- `POST /api/v1/inventory/units`
- `POST /api/v1/inventory/unit-conversions`
- `GET/POST /api/v1/inventory/warehouses`
- `POST /api/v1/inventory/suppliers`
- `POST /api/v1/inventory/receipts`
- `POST /api/v1/inventory/adjustments`
- `GET /api/v1/inventory/snapshots`
- `GET /api/v1/inventory/transactions`

### صفحات

- Inventory items.
- Units و unit conversions.
- Warehouses.
- Suppliers.
- Goods receipt form.
- Stock adjustment form.
- Snapshot و low stock report.
- Ledger read-only.

### Definition of Done

- receipt و adjustment ledger را تغییر دهند.
- snapshot بعد از عملیات به‌روزرسانی شود.
- ledger read-only باشد و edit/delete نداشته باشد.

## فاز 6: Recipe Costing

### APIها

- `GET /api/v1/recipe-costing/products/{productId}?variantId={variantId}`
- `POST /api/v1/recipe-costing/recipes`
- `POST /api/v1/recipe-costing/recipes/{id}/ingredients`
- `POST /api/v1/recipe-costing/modifiers/{id}/ingredients`
- `GET /api/v1/recipe-costing/products/{productId}/cost?branchId={branchId}&variantId={variantId}`
- `GET /api/v1/recipe-costing/combos/{comboId}/cost?branchId={branchId}`
- `POST /api/v1/recipe-costing/recalculate`

### صفحات

- Recipe editor برای product/variant.
- Ingredient selector از inventory items.
- Waste percentage و quantity inputs.
- Product cost detail.
- Combo cost detail.
- Recalculate branch costs action.

### Definition of Done

- cost بر اساس branch واقعی خوانده شود.
- حاشیه سود محصول در UI قابل بررسی باشد.
- recalculation وضعیت loading/result واضح داشته باشد.

## فاز 7: Sales/POS MVP

### APIها

- `POST /api/v1/sales/orders`
- `GET /api/v1/sales/orders/{id}`
- `POST /api/v1/sales/orders/{id}/items`
- `POST /api/v1/sales/orders/{id}/submit`
- `POST /api/v1/sales/orders/{id}/pay`

### صفحات

- POS fast order shell.
- Product picker از branch menu.
- Draft order panel.
- Add item با idempotency key.
- Submit order.
- Pay order.
- Order detail.

### Definition of Done

- order با branch context ساخته شود.
- submit فقط برای Draft فعال باشد.
- payment amount باید دقیقاً برابر total باشد.
- replay idempotency باعث duplicate item/payment نشود.

## فاز 8: Cash Flow MVP

### APIها

- `GET/POST /api/v1/cash-flow/cash-boxes`
- `GET/POST /api/v1/cash-flow/transactions`
- `GET/POST /api/v1/cash-flow/bank-accounts`
- `POST /api/v1/cash-flow/transfers`
- `GET/POST /api/v1/cash-flow/reconciliations`
- `POST /api/v1/cash-flow/reconciliations/{id}/adjust`

### صفحات

- Cash boxes.
- Manual inflow/outflow.
- Bank accounts.
- Transfers.
- Transactions ledger.
- Reconciliation و adjustment.

### Definition of Done

- paid sales order در cash-flow transaction قابل مشاهده باشد.
- manual transactions append-only باشند.
- reconciliation فقط یک بار adjustment بخورد.

## فاز 9: Shell برای ماژول‌های برنامه‌ریزی‌شده

تا وقتی Backend API ندارد، فقط shell/readiness UI ساخته شود و به API وصل نشود:

- Kitchen
- Table Management
- CRM
- Loyalty
- Marketing
- Procurement
- Accounting
- BI
- Forecasting/AI
- Franchise
- IoT

## ترتیب اجرای بعدی فرانت

1. API client و auth/session.
2. Login واقعی و bootstrap app.
3. Permission/module guard.
4. Subscription screens.
5. Menu Engine screens.
6. Inventory screens.
7. Recipe Costing screens.
8. Sales/POS MVP.
9. Cash Flow MVP.
10. Shellهای آینده بدون اتصال API واقعی.
