CREATE DATABASE IF NOT EXISTS coworking CHARACTER SET utf8mb4;
USE coworking;
--
-- Create model Usuario
--
CREATE TABLE `reservas_usuario` (`id` bigint AUTO_INCREMENT NOT NULL PRIMARY KEY, `password` varchar(128) NOT NULL, `last_login` datetime(6) NULL, `is_superuser` bool NOT NULL, `username` varchar(150) NOT NULL UNIQUE, `first_name` varchar(150) NOT NULL, `last_name` varchar(150) NOT NULL, `email` varchar(254) NOT NULL, `is_staff` bool NOT NULL, `is_active` bool NOT NULL, `date_joined` datetime(6) NOT NULL, `telefono` varchar(20) NOT NULL, `rol` varchar(10) NOT NULL);
CREATE TABLE `reservas_usuario_groups` (`id` bigint AUTO_INCREMENT NOT NULL PRIMARY KEY, `usuario_id` bigint NOT NULL, `group_id` integer NOT NULL);
CREATE TABLE `reservas_usuario_user_permissions` (`id` bigint AUTO_INCREMENT NOT NULL PRIMARY KEY, `usuario_id` bigint NOT NULL, `permission_id` integer NOT NULL);
--
-- Create model Reserva
--
CREATE TABLE `reservas_reserva` (`id` bigint AUTO_INCREMENT NOT NULL PRIMARY KEY, `fecha` date NOT NULL, `hora_inicio` time(6) NOT NULL, `hora_fin` time(6) NOT NULL, `cantidad_personas` integer UNSIGNED NOT NULL CHECK (`cantidad_personas` >= 0), `usuario_id` bigint NOT NULL);
ALTER TABLE `reservas_usuario_groups` ADD CONSTRAINT `reservas_usuario_groups_usuario_id_group_id_57f59469_uniq` UNIQUE (`usuario_id`, `group_id`);
ALTER TABLE `reservas_usuario_groups` ADD CONSTRAINT `reservas_usuario_gro_usuario_id_3187c3a4_fk_reservas_` FOREIGN KEY (`usuario_id`) REFERENCES `reservas_usuario` (`id`);
ALTER TABLE `reservas_usuario_groups` ADD CONSTRAINT `reservas_usuario_groups_group_id_3c3ca4c4_fk_auth_group_id` FOREIGN KEY (`group_id`) REFERENCES `auth_group` (`id`);
ALTER TABLE `reservas_usuario_user_permissions` ADD CONSTRAINT `reservas_usuario_user_pe_usuario_id_permission_id_8e4f33d0_uniq` UNIQUE (`usuario_id`, `permission_id`);
ALTER TABLE `reservas_usuario_user_permissions` ADD CONSTRAINT `reservas_usuario_use_usuario_id_5d57d460_fk_reservas_` FOREIGN KEY (`usuario_id`) REFERENCES `reservas_usuario` (`id`);
ALTER TABLE `reservas_usuario_user_permissions` ADD CONSTRAINT `reservas_usuario_use_permission_id_cfccdc1c_fk_auth_perm` FOREIGN KEY (`permission_id`) REFERENCES `auth_permission` (`id`);
ALTER TABLE `reservas_reserva` ADD CONSTRAINT `reservas_reserva_usuario_id_531da18c_fk_reservas_usuario_id` FOREIGN KEY (`usuario_id`) REFERENCES `reservas_usuario` (`id`);
