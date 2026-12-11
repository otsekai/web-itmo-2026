-- Схема БД проекта. Выполняется автоматически один раз — при создании пустой базы.
-- Каждое изменение структуры (CREATE TABLE, ALTER TABLE, индексы) выполните на своей базе
-- (Adminer или консоль) и допишите тот же SQL в конец этого файла.

CREATE TABLE `User` (
    `id`           BIGINT       NOT NULL AUTO_INCREMENT,
    `login`        VARCHAR(255) NOT NULL,
    `email`        VARCHAR(255) NOT NULL,
    `passwordSha`  VARCHAR(255) NOT NULL,
    `creationTime` DATETIME     NOT NULL,
    PRIMARY KEY (`id`),
    UNIQUE KEY `uk_User_login` (`login`),
    UNIQUE KEY `uk_User_email` (`email`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

CREATE TABLE `Event` (
    `id`           BIGINT NOT NULL AUTO_INCREMENT,
    `userId`       BIGINT NOT NULL,
    `type`         ENUM('ENTER', 'LOGOUT') NOT NULL,
    `creationTime` DATETIME NOT NULL,
    PRIMARY KEY (`id`),
    CONSTRAINT `fk_Event_userId` FOREIGN KEY (`userId`) REFERENCES `User` (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

CREATE TABLE `Talk` (
    `id`           BIGINT NOT NULL AUTO_INCREMENT,
    `sourceUserId` BIGINT NOT NULL,
    `targetUserId` BIGINT NOT NULL,
    `text`         VARCHAR(300) NOT NULL,
    `creationTime` DATETIME NOT NULL,
    PRIMARY KEY (`id`),
    KEY `ix_Talk_source_created` (`sourceUserId`, `creationTime`),
    KEY `ix_Talk_target_created` (`targetUserId`, `creationTime`),
    CONSTRAINT `fk_Talk_sourceUserId` FOREIGN KEY (`sourceUserId`) REFERENCES `User` (`id`),
    CONSTRAINT `fk_Talk_targetUserId` FOREIGN KEY (`targetUserId`) REFERENCES `User` (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;
