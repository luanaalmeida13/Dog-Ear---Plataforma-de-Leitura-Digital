using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using CATALOGO_BE.Models;
using CATALOGO_BE.Repositories;
using CATALOGO_BE.Services;

var builder = WebApplication.CreateBuilder(args);


builder.Services.AddControllers();
// DOGEAR_FE - permite pedidos do frontend Angular (localhost:4200)
builder.Services.AddCors(options =>
{
    options.AddPolicy("DogEarFrontend", policy =>
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod());
});

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

// base de dados MySQL na Clever Cloud; a connection string fica nos user-secrets (ConnectionStrings:CatalogDb)
string connectionString = builder.Configuration.GetConnectionString("CatalogDb")
    ?? throw new InvalidOperationException("Falta configurar a connection string (dotnet user-secrets set \"ConnectionStrings:CatalogDb\" \"...\").");

builder.Services.AddDbContext<CatalogContext>(opt =>
{
    opt.UseMySql(connectionString, new MySqlServerVersion(new Version(8, 0)));
});

// US009 - cliente HTTP para a Open Library
builder.Services.AddHttpClient("OpenLibrary", client =>
{
    client.BaseAddress = new Uri("https://openlibrary.org/");
    client.Timeout = TimeSpan.FromSeconds(10);
    client.DefaultRequestHeaders.UserAgent.ParseAdd("DogEar/1.0 (SINF2)");
});

// US036 - cliente HTTP para a LEITURA_BE (saber se uma publicação está na biblioteca de algum leitor)
builder.Services.AddHttpClient("LeituraBE", client =>
{
    client.BaseAddress = new Uri(builder.Configuration["LeituraBeUrl"] ?? "http://localhost:8080/");
    client.Timeout = TimeSpan.FromSeconds(5);
});

// US056/US057 - autenticação com tokens JWT emitidos pela LEITURA_BE (POST api/auth/login)
// o segredo é o mesmo da LEITURA_BE (JWT_SECRET no .env) e fica nos user-secrets (Jwt:Key)
string jwtKey = builder.Configuration["Jwt:Key"]
    ?? throw new InvalidOperationException("Falta configurar o segredo dos tokens (dotnet user-secrets set \"Jwt:Key\" \"...\").");

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.MapInboundClaims = false;           // mantém os nomes dos campos do token ("sub", "role", "name")
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidIssuer = "DOGEAR_LEITURA_BE",
            ValidateAudience = true,
            ValidAudience = "DOGEAR",
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey)),
            RoleClaimType = "role",                 // [Authorize(Roles = "Administrator")] usa o campo "role" do token
            NameClaimType = "name"
        };
    });
builder.Services.AddAuthorization();

var app = builder.Build();

// cria/atualiza as tabelas na base de dados com as migrações que ainda não foram aplicadas
using (var scope = app.Services.CreateScope())
{
    scope.ServiceProvider.GetRequiredService<CatalogContext>().Database.Migrate();
}

app.UseCors("DogEarFrontend");

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.UseSwaggerUI(options => options.SwaggerEndpoint("/openapi/v1.json", "Swagger"));
}

app.UseHttpsRedirection();

app.UseAuthentication();     // US056/US057 - lê e valida o token do cabeçalho Authorization
app.UseAuthorization();

app.MapControllers();

app.Run();
