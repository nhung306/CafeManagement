# CafeProject

This repository contains two main parts:

- `src/` - ASP.NET Core backend API
- `cafe-ui/` - React + TypeScript frontend

## Running the backend

1. Open a terminal in the project root.
2. Change to the backend folder:

```bash
cd src
```

3. Build the backend:

```bash
dotnet build CafeProject.csproj
```

4. Run the backend:

```bash
dotnet run --project CafeProject.csproj --urls "https://localhost:7090;http://localhost:5138"
```

The backend API will be available at:

- `https://localhost:7090`
- `http://localhost:5138`

## Running the frontend

1. Open another terminal in the project root.
2. Change to the UI folder:

```bash
cd cafe-ui
```

3. Install dependencies (if needed):

```bash
npm install
```

4. Start the Vite development server:

```bash
npm run dev
```

The frontend will be available at:

- `http://localhost:5173`

## Notes

- The frontend API client is configured to use `https://localhost:7090`.
- The backend currently uses an in-memory fake database (`src/Database/FakeDb.cs`).
- If the backend port is already in use, stop the conflicting process or update the launch URL in `src/Properties/launchSettings.json` and the frontend `cafe-ui/src/api/api.ts` configuration.

## Switching from FakeDb to a real database

To remove the fake database and use a real database instead:

1. Add or verify your connection string in `src/appsettings.json`:

```json
{
  "ConnectionStrings": {
    "Default": "Server=localhost;Database=CafeDb;User Id=sa;Password=YourPassword;TrustServerCertificate=True"
  }
}
```

2. In `src/Program.cs`, register `DbConnectionFactory` instead of `FakeDb`:

```csharp
builder.Services.AddSingleton<DbConnectionFactory>();
builder.Services.AddScoped<AuthService>();
builder.Services.AddScoped<ProductService>();
builder.Services.AddScoped<OrderService>();
```

3. Update service constructors to inject `DbConnectionFactory` and query the database using Dapper instead of reading `FakeDb`.

4. Remove or delete `src/Database/FakeDb.cs` once the real database services are working.

5. Update controllers and models as needed to match your real database schema.

6. Make sure the `Microsoft.Data.SqlClient` package is installed in `src/CafeProject.csproj` and that the database server is running.

After these changes, rebuild the backend and run it again. The app will then use the real database instead of the in-memory fake data store.
