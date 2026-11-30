# Backend image: multi-stage build of DrivingSchool.Api (.NET 10 LTS).
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY Directory.Build.props DrivingSchool.sln ./
COPY src/DrivingSchool.Domain/*.csproj src/DrivingSchool.Domain/
COPY src/DrivingSchool.Application/*.csproj src/DrivingSchool.Application/
COPY src/DrivingSchool.Infrastructure/*.csproj src/DrivingSchool.Infrastructure/
COPY src/DrivingSchool.Api/*.csproj src/DrivingSchool.Api/
RUN dotnet restore src/DrivingSchool.Api/DrivingSchool.Api.csproj
COPY src/ src/
RUN dotnet publish src/DrivingSchool.Api/DrivingSchool.Api.csproj -c Release -o /app --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
COPY --from=build /app .
ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080
USER $APP_UID
ENTRYPOINT ["dotnet", "DrivingSchool.Api.dll"]
