# gamesUDONE Ranking

Proyecto full stack con Spring Boot 3.5 y Java 25 en `backend/`, React + Vite en `frontend/`, y H2 persistente en `data/`.

## Estructura

- `backend/src/main/`: API Spring Boot, entidades y configuración.
- `backend/src/test/`: pruebas del backend.
- `frontend/src/`: interfaz React, componentes y estilos.
- `data/`: base de datos local H2.
- `pom.xml`: build Maven del proyecto y coordinación con el frontend.

## Desarrollo local

Desde la raíz, inicia el backend y compila el frontend:

```powershell
mvn spring-boot:run
```

Maven prepara Node.js, instala las dependencias declaradas en `frontend/` y compila React/Vite en `target/classes/static`. Spring Boot sirve la página y el API desde el mismo puerto.

Abre `http://localhost:8080/ranking.html`. No se necesita iniciar un segundo servidor.

El endpoint `GET /api/ranking?period=weekly|monthly|all-time` devuelve `{ rankings, resetDate }`. H2 guarda sus archivos en `data/rankingdb`; al primer inicio se insertan 55 registros de demostración por período y se conservan entre reinicios. La consola H2 no está habilitada por defecto.

Para desarrollo con recarga en caliente de Vite, ejecuta `npm run dev` dentro de `frontend/`; ese modo usa `http://localhost:8085/ranking.html` y reenvía `/api` al backend.

Para ejecutar pruebas, usa `mvn test` desde la raíz. Maven compila el frontend durante el ciclo de build.
