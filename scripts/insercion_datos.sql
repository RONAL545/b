-- ===========================
-- INSERTAR USUARIOS CON CONTRASEÑAS ENCRIPTADAS (bcrypt - 12 rounds)
-- ===========================
--
-- Contraseñas originales (solo para referencia):
-- admin@zerowaste.com       -> admin123
-- personal1-5@zerowaste.com -> personal123
-- estudiante1-3@zerowaste.com -> student123
--
-- IMPORTANTE: Este SQL reemplaza las contraseñas en texto plano
-- con contraseñas encriptadas usando bcrypt con 12 rounds (salt)
-- ===========================
-- =============================
-- PERFIL
-- =============================
TRUNCATE TABLE public.perfil RESTART IDENTITY CASCADE;
TRUNCATE TABLE public.edificio RESTART IDENTITY CASCADE;
TRUNCATE TABLE public.tipo_recoleccion RESTART IDENTITY CASCADE;
TRUNCATE TABLE public.usuario RESTART IDENTITY CASCADE;

INSERT INTO public.perfil (nombre, descripcion, estado)
VALUES
('Administrador', 'Usuario con permisos completos', 1),
('Personal', 'Empleado o responsable de recolección', 1),
('Estudiante', 'Alumno participante del programa', 1);

-- =============================
-- SEDE
-- =============================
INSERT INTO public.sede (id_sede, nombre, imagen, estado)
VALUES
(1, 'La Capilla - Académico', NULL, 1),
(2, 'La Capilla - Administrativo', NULL, 1),
(3, 'Ayabacas', NULL, 1),
(4, 'Santa Catalina', NULL, 1);

-- =============================
-- EDIFICIO
-- =============================
INSERT INTO public.edificio (nombre, sede_id, estado)
VALUES
('EPIERR', 3, 1),
('EPIAF', 3, 1),
('EPIIA', 3, 1),
('EPITIC', 3, 1),
('Área recreativa', 1, 1),
('Auditorio', 1, 1),
('Bienestar universitario', 1, 1),
('Aulas generales', 1, 1),
('Patio', 1, 1),
('Laboratorios generales', 1, 1),
('Pabellón administrativo', 2, 1),
('Edificio Principal', 4, 1);

-- =============================
-- USUARIOS
-- =============================
INSERT INTO public.usuario (email, usuario, dni, password, nombre, apellido, telefono, perfil_id) VALUES
('admin@zerowaste.com', 'admin', '12345678', '$2b$12$YQBfA7xNs8cY8.phhxLrZOc/MoZxKn/9W.rX6eSb7moYKfHXG2Y.C', 'Carlos', 'Gonzales', '999888777', 1),
('personal1@zerowaste.com', 'personal1', '87654321', '$2b$12$Sn6IbsT0fbH2tc.hJ8F9n.IW/MC5DJTM0Tz/gUk8pbZ4xwTorh7fm', 'María', 'Lopez', '988776655', 2),
('estudiante1@zerowaste.com', 'estudiante1', '56781234', '$2b$12$tD7wGZPxlxGvYo5W55DiYeRGs2rdI./Y/avQ4VRPU4Bv34pMOCaNG', 'Jorge', 'Ramirez', '977665544', 3),
('personal2@zerowaste.com', 'personal2', '45671234', '$2b$12$rGcLFUqUM3S8LIAwObkJ4.axhGN.LZ2w9ghWxTucPuvqp8AU7tqBa', 'Laura', 'Fernandez', '966554433', 2),
('personal3@zerowaste.com', 'personal3', '65432109', '$2b$12$OJOyVVgGP4z7I8/TbeJT1e7tS3GH5hoLb2f87t32tA3Qa7hxoLBTe', 'Andrés', 'Salazar', '955443322', 2),
('estudiante2@zerowaste.com', 'estudiante2', '11223344', '$2b$12$O.PqRvare3eQM6.WvZUQNeBUBEXIzctaP9entFPcXlIeaNtri6o1u', 'Sofía', 'Martinez', '933221100', 3),
('estudiante3@zerowaste.com', 'estudiante3', '99887766', '$2b$12$3AnffA3HpuLKtKXaKyhYYuX85pjG5RuYUfcKyFMlOMbB6f76mSBFe', 'Luis', 'Vega', '922110099', 3),
('personal4@zerowaste.com', 'personal4', '77889900', '$2b$12$Mk6NcA6uJi2lkZdcwpRxjeYlk.Pfwd9PradjJzS8hHOVMgsjvbLse', 'Paola', 'Hernandez', '911009988', 2),
('personal5@zerowaste.com', 'personal5', '22334455', '$2b$12$qPJ.HeACNpnNLTNB1xHoze6DpZsDARzUafrbwSpZq4ZGGepDZyrKu', 'Ricardo', 'Torres', '900998877', 2);

-- =============================
-- TIPO DE RECOLECCIÓN
-- =============================
INSERT INTO public.tipo_recoleccion (nombre, descripcion, estado)
VALUES
('Pilas', 'Recolección los 6 tachos', 1),
('Canastillas', 'Recolección de solo botellas', 1),
('Tacho', 'Recolección de papel', 1);

-- =============================
-- REGISTROS DEL PERSONAL (observaciones = NULL)
-- =============================
-- =============================
-- REGISTRO PERSONAL (estructura confirmada)
-- =============================

INSERT INTO public.registro_personal
(usuario_id, edificio_id, tipo_recoleccion_id, observaciones, fecha_registro, estado)
VALUES
(2, 1, 1, NULL, NOW(), 1),
(4, 2, 2, NULL, NOW(), 1),
(5, 3, 3, NULL, NOW(), 1),
(8, 4, 1, NULL, NOW(), 1),
(9, 5, 2, NULL, NOW(), 1);




-- =============================
-- DETALLES DEL PERSONAL (observaciones no aplican)
-- =============================
INSERT INTO public.detalle_personal_pilas (registro_personal_id, plasticos_kg, organicos_kg, vidrio_kg, metales_kg, papel_carton_kg, no_aprovechables_kg)
VALUES
(1, 1.5, 0, 0.7, 0.2, 0.4, 0.1),
(4, 2.2, 0, 1.0, 0.5, 0.8, 0.2);

INSERT INTO public.detalle_personal_canastillas (registro_personal_id, plasticos_kg)
VALUES
(2, 3.4),
(5, 4.8);

INSERT INTO public.detalle_personal_tacho (registro_personal_id, papel_kg)
VALUES
(3, 5.6),
(5, 3.3);

-- =============================
-- REGISTROS DE ESTUDIANTES (observaciones = NULL)
-- =============================
INSERT INTO public.registro_estudiante 
(usuario_id, edificio_id, codigo_pila, fecha_registro, observaciones) -- 1. Agrega la columna aquí
VALUES
(3, 1, 'PILA-2025-001', NOW(), NULL), -- 2. Agrega el valor NOW() aquí
(6, 2, 'PILA-2025-002', NOW(), NULL),
(7, 3, 'PILA-2025-003', NOW(), NULL);

-- =============================
-- DETALLES DE VERIFICACIÓN DE ESTUDIANTES
-- =============================
INSERT INTO public.detalle_estudiante_verificacion (registro_estudiante_id, papel_carton, plasticos, metales, organicos, vidrio, no_aprovechables)
VALUES
(1, TRUE, TRUE, FALSE, FALSE, TRUE, FALSE),
(2, FALSE, TRUE, TRUE, FALSE, FALSE, FALSE),
(3, TRUE, FALSE, TRUE, FALSE, TRUE, FALSE);



