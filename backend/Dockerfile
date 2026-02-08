FROM maven:3.9.9-eclipse-temurin-21 AS build
WORKDIR /back/app
COPY pom.xml .
RUN mvn dependency:go-offline
COPY ./src ./src
RUN mvn clean install -DskipTests 

FROM eclipse-temurin:21-jre-jammy AS final
WORKDIR /back/app
EXPOSE 8082
COPY --from=build /back/app/target/*.jar /back/app/*.jar
ENTRYPOINT ["java", "-jar", "/back/app/*.jar"]