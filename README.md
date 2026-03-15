# Simulador de Procesamiento de Pagos

Proyecto para la actividad de principios SOLID en Python. Incluye:

- `pagos_solid.py`: script independiente con `PaymentMethod`, `PayPalPayment`, `StripePayment` y `PaymentProcessor`.
- `backend/`: API en Django que simula pagos siguiendo SRP, OCP y DIP.
- `frontend/`: interfaz en React + TypeScript con componentes separados y consumo de la API.

## Revision rapida de la investigacion

El PDF adjunto si cubre los cinco principios SOLID y los relaciona con problemas reales:

- `SRP`: separar responsabilidades para reducir cambios colaterales.
- `OCP`: extender el sistema sin modificar codigo existente.
- `LSP`: cualquier implementacion de `PaymentMethod` debe funcionar igual para el procesador.
- `ISP`: la interfaz de pago expone solo lo necesario.
- `DIP`: `PaymentProcessor` depende de la abstraccion `PaymentMethod`.

La app replica esa idea usando un registro de metodos de pago y un procesador desacoplado.

## Estructura

### Backend Django

- `payments/domain/`: entidades e interfaz `PaymentMethod`.
- `payments/services/`: registro de metodos, `PaymentProcessor` y servicio de aplicacion.
- `payments/api/`: serializers, vistas y rutas REST.

Endpoints:

- `GET /api/payment-methods/`
- `POST /api/payments/simulate/`

### Frontend React

- `src/components/`: interfaz dividida por componentes.
- `src/hooks/`: carga de metodos desde la API.
- `src/services/`: cliente HTTP.
- `src/types/`: contratos TypeScript.

## Ejecucion

### 1. Backend

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
cd backend
..\.venv\Scripts\python.exe manage.py migrate
..\.venv\Scripts\python.exe manage.py runserver
```

### 2. Frontend

```powershell
cd frontend
npm install
npm run dev
```

La URL por defecto de la API es `http://127.0.0.1:8000/api`.

Si quieres cambiarla, crea un archivo `frontend/.env` con:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

### 3. Script solicitado por la actividad

```powershell
.\.venv\Scripts\python.exe pagos_solid.py
```

## Verificacion sugerida

```powershell
cd backend
..\.venv\Scripts\python.exe manage.py test
..\.venv\Scripts\python.exe manage.py check

cd ..\frontend
npm run build
```
