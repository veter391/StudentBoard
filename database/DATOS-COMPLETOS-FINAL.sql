-- ============================================
-- DATOS COMPLETOS DE PRUEBA - VERSIÓN FINAL
-- ============================================
-- EJECUTA ESTO en Supabase SQL Editor como ADMIN
-- Dashboard > SQL Editor > New Query > Pega esto > RUN
-- ============================================

DO $$
DECLARE
    empresa1_id UUID;
    empresa2_id UUID;
    empresa3_id UUID;
    estudiante1_id UUID;
    estudiante2_id UUID;
    estudiante3_id UUID;
BEGIN
    -- ============================================
    -- CREAR USUARIOS EN auth.users
    -- ============================================

    -- Empresa 1: TechStart Solutions
    INSERT INTO auth.users (
        instance_id,
        id,
        aud,
        role,
        email,
        encrypted_password,
        email_confirmed_at,
        raw_app_meta_data,
        raw_user_meta_data,
        created_at,
        updated_at,
        confirmation_token,
        recovery_token,
        email_change_token_new,
        email_change
    ) VALUES (
        '00000000-0000-0000-0000-000000000000',
        gen_random_uuid(),
        'authenticated',
        'authenticated',
        'techstart@demo.com',
        crypt('Demo123456!', gen_salt('bf')),
        NOW(),
        '{"provider":"email","providers":["email"]}',
        '{"role":"company","first_name":"Tech","last_name":"Start"}',
        NOW(),
        NOW(),
        '',
        '',
        '',
        ''
    ) RETURNING id INTO empresa1_id;

    -- Empresa 2: DataFlow Analytics
    INSERT INTO auth.users (
        instance_id,
        id,
        aud,
        role,
        email,
        encrypted_password,
        email_confirmed_at,
        raw_app_meta_data,
        raw_user_meta_data,
        created_at,
        updated_at,
        confirmation_token,
        recovery_token,
        email_change_token_new,
        email_change
    ) VALUES (
        '00000000-0000-0000-0000-000000000000',
        gen_random_uuid(),
        'authenticated',
        'authenticated',
        'dataflow@demo.com',
        crypt('Demo123456!', gen_salt('bf')),
        NOW(),
        '{"provider":"email","providers":["email"]}',
        '{"role":"company","first_name":"Data","last_name":"Flow"}',
        NOW(),
        NOW(),
        '',
        '',
        '',
        ''
    ) RETURNING id INTO empresa2_id;

    -- Empresa 3: MobileFirst Apps
    INSERT INTO auth.users (
        instance_id,
        id,
        aud,
        role,
        email,
        encrypted_password,
        email_confirmed_at,
        raw_app_meta_data,
        raw_user_meta_data,
        created_at,
        updated_at,
        confirmation_token,
        recovery_token,
        email_change_token_new,
        email_change
    ) VALUES (
        '00000000-0000-0000-0000-000000000000',
        gen_random_uuid(),
        'authenticated',
        'authenticated',
        'mobilefirst@demo.com',
        crypt('Demo123456!', gen_salt('bf')),
        NOW(),
        '{"provider":"email","providers":["email"]}',
        '{"role":"company","first_name":"Mobile","last_name":"First"}',
        NOW(),
        NOW(),
        '',
        '',
        '',
        ''
    ) RETURNING id INTO empresa3_id;

    -- Estudiante 1: Ana García
    INSERT INTO auth.users (
        instance_id,
        id,
        aud,
        role,
        email,
        encrypted_password,
        email_confirmed_at,
        raw_app_meta_data,
        raw_user_meta_data,
        created_at,
        updated_at,
        confirmation_token,
        recovery_token,
        email_change_token_new,
        email_change
    ) VALUES (
        '00000000-0000-0000-0000-000000000000',
        gen_random_uuid(),
        'authenticated',
        'authenticated',
        'ana.garcia@demo.com',
        crypt('Demo123456!', gen_salt('bf')),
        NOW(),
        '{"provider":"email","providers":["email"]}',
        '{"role":"student","first_name":"Ana","last_name":"García"}',
        NOW(),
        NOW(),
        '',
        '',
        '',
        ''
    ) RETURNING id INTO estudiante1_id;

    -- Estudiante 2: Carlos Martínez
    INSERT INTO auth.users (
        instance_id,
        id,
        aud,
        role,
        email,
        encrypted_password,
        email_confirmed_at,
        raw_app_meta_data,
        raw_user_meta_data,
        created_at,
        updated_at,
        confirmation_token,
        recovery_token,
        email_change_token_new,
        email_change
    ) VALUES (
        '00000000-0000-0000-0000-000000000000',
        gen_random_uuid(),
        'authenticated',
        'authenticated',
        'carlos.martinez@demo.com',
        crypt('Demo123456!', gen_salt('bf')),
        NOW(),
        '{"provider":"email","providers":["email"]}',
        '{"role":"student","first_name":"Carlos","last_name":"Martínez"}',
        NOW(),
        NOW(),
        '',
        '',
        '',
        ''
    ) RETURNING id INTO estudiante2_id;

    -- Estudiante 3: Laura Sánchez (TU!)
    INSERT INTO auth.users (
        instance_id,
        id,
        aud,
        role,
        email,
        encrypted_password,
        email_confirmed_at,
        raw_app_meta_data,
        raw_user_meta_data,
        created_at,
        updated_at,
        confirmation_token,
        recovery_token,
        email_change_token_new,
        email_change
    ) VALUES (
        '00000000-0000-0000-0000-000000000000',
        gen_random_uuid(),
        'authenticated',
        'authenticated',
        'laura.sanchez@demo.com',
        crypt('Demo123456!', gen_salt('bf')),
        NOW(),
        '{"provider":"email","providers":["email"]}',
        '{"role":"student","first_name":"Laura","last_name":"Sánchez"}',
        NOW(),
        NOW(),
        '',
        '',
        '',
        ''
    ) RETURNING id INTO estudiante3_id;

    -- ============================================
    -- PERFILES DE EMPRESAS
    -- ============================================

    INSERT INTO company_profiles (user_id, company_name, industry, company_size, description, website, location, founded_year, verified) VALUES
    (empresa1_id, 'TechStart Solutions', 'Tecnología', '11-50', 'Startup tecnológica especializada en desarrollo de soluciones SaaS para pequeñas y medianas empresas. Trabajamos con las últimas tecnologías y metodologías ágiles. Nuestro equipo es joven, dinámico y apasionado por la innovación.', 'https://techstart-solutions.com', 'Madrid', 2020, true),
    (empresa2_id, 'DataFlow Analytics', 'Análisis de Datos', '51-200', 'Empresa líder en soluciones de análisis de datos y business intelligence. Ayudamos a empresas a tomar decisiones basadas en datos mediante visualizaciones interactivas y modelos predictivos avanzados.', 'https://dataflow-analytics.com', 'Barcelona', 2018, true),
    (empresa3_id, 'MobileFirst Apps', 'Desarrollo Móvil', '11-50', 'Agencia de desarrollo móvil especializada en crear aplicaciones nativas e híbridas para iOS y Android. Trabajamos con clientes de diversos sectores, desde startups hasta grandes corporaciones.', 'https://mobilefirst-apps.com', 'Valencia', 2019, false);

    -- ============================================
    -- PERFILES DE ESTUDIANTES
    -- ============================================

    INSERT INTO student_profiles (user_id, bio, university, degree, graduation_year, skills, location, github_url, linkedin_url, portfolio_url) VALUES
    (estudiante1_id, 'Estudiante apasionada por el desarrollo web y la inteligencia artificial. Busco oportunidades para aplicar mis conocimientos en proyectos reales y seguir aprendiendo de profesionales experimentados. Me considero una persona proactiva, creativa y con gran capacidad de trabajo en equipo.', 'Universidad Complutense de Madrid', 'Ingeniería Informática', 2025, ARRAY['JavaScript', 'React', 'Node.js', 'Python', 'SQL', 'Git', 'TypeScript', 'HTML/CSS'], 'Madrid', 'https://github.com/anagarcia', 'https://linkedin.com/in/ana-garcia-dev', 'https://anagarcia.dev'),

    (estudiante2_id, 'Futuro ingeniero con enfoque en desarrollo móvil y experiencia de usuario. He participado en varios proyectos universitarios y hackathons. Me apasiona crear aplicaciones que resuelvan problemas reales y mejoren la vida de las personas.', 'Universidad Politécnica de Valencia', 'Ingeniería del Software', 2024, ARRAY['React Native', 'Flutter', 'Firebase', 'UI/UX', 'Java', 'Kotlin', 'Swift'], 'Valencia', 'https://github.com/carlosmartinez', 'https://linkedin.com/in/carlos-martinez-mobile', NULL),

    (estudiante3_id, 'Estudiante de último año apasionado por el desarrollo full-stack. Experiencia trabajando con React, Node.js y bases de datos relacionales. He completado varios proyectos académicos y personales. Busco mi primera oportunidad profesional para aplicar y expandir mis conocimientos en un entorno real.', 'Universidad Autónoma de Madrid', 'Ingeniería Informática', 2025, ARRAY['JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Python', 'Git', 'TailwindCSS', 'Docker'], 'Madrid', 'https://github.com/laurasanchez', 'https://linkedin.com/in/laura-sanchez', 'https://laura-portfolio.com');

    -- ============================================
    -- OPORTUNIDADES
    -- ============================================

    -- Oportunidades de TechStart Solutions
    INSERT INTO opportunities (company_id, title, type, location, location_type, description, requirements, responsibilities, benefits, salary_range, duration, start_date, deadline, status) VALUES
    (empresa1_id, 'Prácticas en Desarrollo Frontend - React', 'internship', 'Madrid', 'hybrid',
    'Buscamos un estudiante apasionado por el desarrollo frontend para unirse a nuestro equipo. Trabajarás en proyectos reales construyendo interfaces de usuario modernas y responsivas utilizando React y TypeScript.

Esta es una excelente oportunidad para aprender de desarrolladores experimentados, trabajar con tecnologías modernas y contribuir a productos que utilizan miles de usuarios.

Ofrecemos un ambiente de trabajo colaborativo, horarios flexibles y la posibilidad de trabajar de forma híbrida (2 días en oficina, 3 días remoto).',
    ARRAY['Estudiante de último año de Ingeniería Informática', 'Conocimientos sólidos de JavaScript/TypeScript', 'Experiencia con React (proyectos personales o académicos)', 'Familiaridad con HTML5, CSS3 y diseño responsivo', 'Git y GitHub', 'Disponibilidad mínima 20h/semana'],
    ARRAY['Desarrollar componentes React reutilizables', 'Colaborar con el equipo de diseño', 'Participar en code reviews', 'Escribir tests unitarios', 'Optimizar rendimiento', 'Documentar código'],
    ARRAY['Mentoría de desarrolladores senior', 'Horario flexible', 'Trabajo híbrido', 'Formación continua', 'Snacks y café en oficina', 'Eventos de equipo', 'Posibilidad de contratación'],
    '600-800€/mes', '6 meses', CURRENT_DATE + 30, NOW() + INTERVAL '30 days', 'active'),

    (empresa1_id, 'Prácticas en Desarrollo Backend - Node.js', 'internship', 'Madrid', 'onsite',
    'Únete a nuestro equipo backend para trabajar en nuestras APIs y microservicios. Aprenderás sobre arquitecturas escalables, bases de datos y mejores prácticas de desarrollo backend.

Trabajarás codo a codo con nuestro equipo en proyectos reales, participando en todo el ciclo de desarrollo desde el diseño hasta el despliegue.',
    ARRAY['Conocimientos de Node.js y Express', 'Bases de datos SQL y NoSQL', 'Conceptos de APIs RESTful', 'Docker básico', 'Git', 'Disponibilidad 25h/semana'],
    ARRAY['Desarrollar endpoints de API REST', 'Diseñar y optimizar esquemas de base de datos', 'Implementar autenticación y autorización', 'Escribir tests automatizados', 'Documentar APIs', 'Participar en code reviews'],
    ARRAY['Mentoría de ingenieros senior', 'Ambiente startup dinámico', 'Últimas tecnologías cloud (AWS)', 'Formación continua', 'Snacks y comidas en oficina', 'Eventos mensuales', 'Posible contratación'],
    '700-900€/mes', '6 meses', CURRENT_DATE + 30, NOW() + INTERVAL '30 days', 'active');

    -- Oportunidades de DataFlow Analytics
    INSERT INTO opportunities (company_id, title, type, location, location_type, description, requirements, responsibilities, benefits, salary_range, duration, start_date, deadline, status) VALUES
    (empresa2_id, 'Becario en Data Science y Machine Learning', 'internship', 'Barcelona', 'hybrid',
    'Únete a nuestro equipo de Data Science y aprende a construir modelos de machine learning que impactan decisiones de negocio reales. Trabajarás con grandes volúmenes de datos y las últimas técnicas de análisis predictivo.

Esta posición es ideal para estudiantes que quieran aplicar sus conocimientos teóricos en proyectos reales.',
    ARRAY['Estudiante de Ciencia de Datos, Estadística o similar', 'Python y librerías ML (scikit-learn, pandas)', 'SQL y bases de datos', 'Jupyter Notebooks', 'Conocimientos de estadística', 'Capacidad analítica'],
    ARRAY['Preprocesar y limpiar datos', 'Desarrollar y entrenar modelos ML', 'Crear visualizaciones de datos', 'Realizar análisis exploratorios', 'Documentar experimentos', 'Presentar hallazgos'],
    ARRAY['Mentoría personalizada', 'Acceso a infraestructura cloud (AWS/GCP)', 'Formación en MLOps', 'Trabajo con datos reales', 'Horario flexible', 'Modelo híbrido', 'Certificado de prácticas', 'Alta probabilidad de contratación'],
    '800-1000€/mes', '6-12 meses', CURRENT_DATE + 45, NOW() + INTERVAL '45 days', 'active'),

    (empresa2_id, 'Analista de Datos Junior - Business Intelligence', 'part-time', 'Barcelona', 'hybrid',
    'Buscamos un analista de datos para media jornada que nos ayude a convertir datos en insights accionables. Trabajarás creando dashboards, reportes y análisis que impactan decisiones de negocio.

Perfecta para estudiantes que quieran combinar estudios con experiencia profesional real.',
    ARRAY['SQL avanzado', 'Experiencia con Tableau o Power BI', 'Excel avanzado', 'Capacidad analítica', 'Atención al detalle', 'Python (plus)'],
    ARRAY['Crear y mantener dashboards interactivos', 'Realizar análisis exploratorios', 'Generar reportes automatizados', 'Identificar tendencias y patrones', 'Colaborar con clientes', 'Presentar hallazgos'],
    ARRAY['Horario flexible (media jornada)', 'Compatible con estudios', 'Trabajo híbrido', 'Formación en herramientas BI', 'Mentoría de analistas senior', 'Proyectos con empresas reconocidas', 'Opción de tiempo completo al graduarse'],
    '500-700€/mes', '6-12 meses', CURRENT_DATE + 20, NOW() + INTERVAL '25 days', 'active');

    -- Oportunidades de MobileFirst Apps
    INSERT INTO opportunities (company_id, title, type, location, location_type, description, requirements, responsibilities, benefits, salary_range, duration, start_date, deadline, status) VALUES
    (empresa3_id, 'Desarrollador Mobile Junior - React Native', 'entry-level', 'Valencia', 'remote',
    'Buscamos un desarrollador mobile junior para unirse a nuestro equipo de desarrollo de aplicaciones móviles. Trabajarás en proyectos para clientes de diversos sectores utilizando React Native.

Esta es una posición 100% remota con contrato indefinido. Ideal para recién graduados que busquen su primera experiencia profesional.',
    ARRAY['Recién graduado o último año', 'Experiencia con React Native', 'JavaScript/TypeScript', 'APIs REST y gestión de estado', 'Git y trabajo colaborativo', 'Disponibilidad completa (40h/semana)'],
    ARRAY['Desarrollar aplicaciones móviles con React Native', 'Integrar APIs y servicios backend', 'Implementar diseños UI/UX', 'Escribir código limpio y mantenible', 'Realizar testing y debugging', 'Participar en code reviews', 'Mantenimiento de apps existentes'],
    ARRAY['Contrato indefinido', 'Trabajo 100% remoto', 'Horario flexible (core hours 10-16)', 'Plan de formación personalizado', 'Budget anual para cursos', 'MacBook Pro + monitor', 'Seguro médico privado', '23 días vacaciones', 'Viernes intensivos todo el año'],
    '18.000-22.000€/año', 'Indefinido', CURRENT_DATE + 60, NOW() + INTERVAL '60 days', 'active'),

    (empresa3_id, 'Prácticas en Desarrollo iOS - Swift', 'internship', 'Valencia', 'hybrid',
    'Aprende desarrollo iOS nativo con Swift. Trabajarás en apps reales para clientes mientras te formas con nuestro equipo senior de desarrolladores iOS.

Perfecto para estudiantes que quieran especializarse en desarrollo móvil nativo.',
    ARRAY['Estudiante de Informática', 'Swift básico o ganas de aprender', 'Programación orientada a objetos', 'Git', 'Inglés técnico (lectura)'],
    ARRAY['Desarrollar features iOS', 'Trabajar con UIKit y SwiftUI', 'Integrar servicios y APIs', 'Publicar en App Store', 'Realizar testing', 'Documentar código'],
    ARRAY['Mentoría especializada en iOS', 'Mac y iPhone de trabajo', 'Proyectos reales de clientes', 'Certificación Apple Developer', 'Formación continua', 'Posible contratación al finalizar'],
    '650-850€/mes', '6 meses', CURRENT_DATE + 40, NOW() + INTERVAL '35 days', 'active');

    -- ============================================
    -- APLICACIONES
    -- ============================================

    -- Ana aplica a 2 oportunidades
    INSERT INTO applications (opportunity_id, student_id, cover_letter, status, applied_at, updated_at)
    SELECT id, estudiante1_id,
    'Estimado equipo de TechStart Solutions,

Me entusiasma enormemente la oportunidad de unirme a su equipo como becaria en desarrollo frontend. Como estudiante de último año de Ingeniería Informática, he trabajado extensivamente con React en varios proyectos académicos y personales.

Recientemente completé un proyecto donde desarrollé una aplicación de gestión de tareas con React, TypeScript y Redux, implementando características como autenticación, filtrado en tiempo real y diseño responsivo. Este proyecto me permitió profundizar en conceptos avanzados de React.

Lo que más me atrae de esta posición es la oportunidad de trabajar en proyectos reales mientras aprendo de desarrolladores experimentados. Estoy disponible para comenzar inmediatamente y puedo dedicar 25-30 horas semanales.

Gracias por considerar mi aplicación.

Saludos cordiales,
Ana García',
    'submitted', NOW() - INTERVAL '2 days', NOW() - INTERVAL '2 days'
    FROM opportunities WHERE title = 'Prácticas en Desarrollo Frontend - React' LIMIT 1;

    INSERT INTO applications (opportunity_id, student_id, cover_letter, status, applied_at, updated_at)
    SELECT id, estudiante1_id,
    'Estimado equipo de DataFlow Analytics,

Me interesa mucho la posición de becaria en Data Science. Aunque mi background principal es desarrollo web, he completado varios cursos de ML y tengo experiencia práctica con Python y análisis de datos.

He trabajado en proyectos académicos de análisis predictivo y visualización de datos que me han dado una base sólida. Me apasiona aprender y estoy muy motivada para sumergirme profundamente en el mundo del machine learning profesional.

Tengo disponibilidad completa y muchas ganas de aprender de su equipo de expertos.

Saludos cordiales,
Ana García',
    'reviewing', NOW() - INTERVAL '5 days', NOW() - INTERVAL '1 day'
    FROM opportunities WHERE title = 'Becario en Data Science y Machine Learning' LIMIT 1;

    -- Carlos aplica a 2 oportunidades
    INSERT INTO applications (opportunity_id, student_id, cover_letter, status, applied_at, updated_at)
    SELECT id, estudiante2_id,
    'Hola equipo de MobileFirst Apps,

Soy estudiante de último año especializado en desarrollo móvil. He trabajado con React Native en varios proyectos universitarios y personales.

Mi proyecto más destacado es una app de networking para estudiantes que actualmente tiene más de 500 usuarios activos. Implementé autenticación con Firebase, chat en tiempo real y sistema de notificaciones push.

Busco mi primera oportunidad profesional para seguir creciendo como desarrollador mobile. Estoy 100% disponible y muy motivado para aprender y contribuir.

Un saludo,
Carlos Martínez',
    'accepted', NOW() - INTERVAL '7 days', NOW() - INTERVAL '1 hour'
    FROM opportunities WHERE title = 'Desarrollador Mobile Junior - React Native' LIMIT 1;

    INSERT INTO applications (opportunity_id, student_id, cover_letter, status, applied_at, updated_at)
    SELECT id, estudiante2_id,
    'Buenas,

Me interesa mucho la posición de prácticas en iOS. Aunque mi experiencia principal es con React Native, siempre he querido aprender desarrollo nativo iOS y creo que esta es la oportunidad perfecta.

Tengo conocimientos básicos de Swift de cursos online y estoy muy motivado para aprender. Mi experiencia previa en desarrollo mobile me permite entender rápidamente los conceptos y patrones de arquitectura.

Disponible 30h/semana y con muchas ganas de aprender de su equipo.

Gracias,
Carlos Martínez',
    'submitted', NOW() - INTERVAL '3 days', NOW() - INTERVAL '3 days'
    FROM opportunities WHERE title LIKE '%iOS%' LIMIT 1;

    -- Laura (la tercera estudiante) también aplica
    INSERT INTO applications (opportunity_id, student_id, cover_letter, status, applied_at, updated_at)
    SELECT id, estudiante3_id,
    'Estimado equipo de TechStart,

Me interesa mucho la posición de prácticas en desarrollo backend. He trabajado con Node.js y Express en varios proyectos académicos y estoy muy motivada para aprender más sobre arquitecturas escalables.

Recientemente completé un proyecto de API REST para un sistema de gestión universitaria, implementando autenticación JWT, roles de usuario y documentación con Swagger.

Disponible inmediatamente con 25h/semana.

Saludos,
Laura Sánchez',
    'submitted', NOW() - INTERVAL '1 day', NOW() - INTERVAL '1 day'
    FROM opportunities WHERE title LIKE '%Backend%' LIMIT 1;

    -- ============================================
    -- OPORTUNIDADES GUARDADAS
    -- ============================================

    INSERT INTO saved_opportunities (student_id, opportunity_id)
    SELECT estudiante1_id, id FROM opportunities WHERE title = 'Prácticas en Desarrollo Backend - Node.js' LIMIT 1;

    INSERT INTO saved_opportunities (student_id, opportunity_id)
    SELECT estudiante1_id, id FROM opportunities WHERE title LIKE '%iOS%' LIMIT 1;

    INSERT INTO saved_opportunities (student_id, opportunity_id)
    SELECT estudiante2_id, id FROM opportunities WHERE title = 'Analista de Datos Junior - BI' LIMIT 1;

    INSERT INTO saved_opportunities (student_id, opportunity_id)
    SELECT estudiante3_id, id FROM opportunities WHERE title = 'Prácticas en Desarrollo Frontend - React' LIMIT 1;

    INSERT INTO saved_opportunities (student_id, opportunity_id)
    SELECT estudiante3_id, id FROM opportunities WHERE title LIKE '%Data Science%' LIMIT 1;

    RAISE NOTICE '==============================================';
    RAISE NOTICE 'DATOS DE PRUEBA CREADOS EXITOSAMENTE!';
    RAISE NOTICE '==============================================';
    RAISE NOTICE 'Empresas creadas: 3';
    RAISE NOTICE 'Estudiantes creados: 3';
    RAISE NOTICE 'Oportunidades activas: 6';
    RAISE NOTICE 'Aplicaciones creadas: 5';
    RAISE NOTICE 'Favoritos guardados: 5';
    RAISE NOTICE '==============================================';
    RAISE NOTICE 'USUARIOS PARA LOGIN:';
    RAISE NOTICE 'Empresas:';
    RAISE NOTICE '  - techstart@demo.com / Demo123456!';
    RAISE NOTICE '  - dataflow@demo.com / Demo123456!';
    RAISE NOTICE '  - mobilefirst@demo.com / Demo123456!';
    RAISE NOTICE 'Estudiantes:';
    RAISE NOTICE '  - ana.garcia@demo.com / Demo123456!';
    RAISE NOTICE '  - carlos.martinez@demo.com / Demo123456!';
    RAISE NOTICE '  - laura.sanchez@demo.com / Demo123456!';
    RAISE NOTICE '==============================================';
END $$;

-- ============================================
-- VERIFICACIÓN
-- ============================================

SELECT 'RESUMEN FINAL' as info, '==================' as valor
UNION ALL
SELECT 'Empresas', COUNT(*)::text FROM company_profiles
UNION ALL
SELECT 'Estudiantes', COUNT(*)::text FROM student_profiles
UNION ALL
SELECT 'Oportunidades Activas', COUNT(*)::text FROM opportunities WHERE status = 'active'
UNION ALL
SELECT 'Aplicaciones', COUNT(*)::text FROM applications
UNION ALL
SELECT 'Favoritos', COUNT(*)::text FROM saved_opportunities;

-- Ver todas las oportunidades
SELECT
    o.title as "Título",
    cp.company_name as "Empresa",
    o.location as "Ubicación",
    CASE o.type
        WHEN 'internship' THEN 'Prácticas'
        WHEN 'part-time' THEN 'Media Jornada'
        WHEN 'entry-level' THEN 'Junior'
    END as "Tipo",
    o.salary_range as "Salario"
FROM opportunities o
JOIN company_profiles cp ON o.company_id = cp.user_id
WHERE o.status = 'active'
ORDER BY o.created_at DESC;
