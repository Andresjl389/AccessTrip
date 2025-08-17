# Aplicación UMB - React Native con Expo Router

Esta es una aplicación móvil nativa desarrollada para la Universidad Manuela Beltrán usando React Native y Expo Router.

## 📱 Características

### Pantalla de Inicio (Splash Screen)
- Información del programa, asignatura, estudiante y docente
- Logo de la UMB
- Transición automática después de 3 segundos

### Menú Principal
- **Página Institucional**: Acceso directo al sitio web de la UMB
- **Buscar Páginas**: Navegador web integrado con entrada de URL personalizada
- **Mensajes**: Sistema de registro y visualización de información personal

### Sistema de Mensajes
- Formulario para registrar nombre, apellido y edad
- Validación de datos en tiempo real
- Almacenamiento local persistente
- Pantalla de visualización con opciones de edición y eliminación

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js (v16 o superior)
- npm o yarn
- Expo CLI: `npm install -g @expo/cli`
- Android Studio (para Android) o Xcode (para iOS)

### Pasos de Instalación

1. **Clonar/crear el proyecto**
   ```bash
   npx create-expo-app aplicacion-umb --template tabs@52
   cd aplicacion-umb
   ```

2. **Instalar dependencias adicionales**
   ```bash
   npx expo install react-native-webview
   npx expo install @react-native-async-storage/async-storage
   npx expo install react-native-safe-area-context
   npx expo install @expo/vector-icons
   ```

3. **Copiar los archivos del proyecto**
   - Reemplaza los archivos existentes con los proporcionados
   - Asegúrate de mantener la estructura de carpetas

4. **Personalizar la información**
   - Edita `app/index.tsx` y actualiza:
     - Tu nombre completo
     - Semestre actual
     - Año actual
     - Nombre del docente

5. **Agregar logo de UMB**
   - Reemplaza `assets/images/icon.png` con el logo oficial de la UMB
   - Formato recomendado: PNG, 512x512 pixels

### Ejecutar la Aplicación

```bash
# Iniciar el servidor de desarrollo
npx expo start

# Para Android
npx expo start --android

# Para iOS (requiere macOS)
npx expo start --ios

# Para web
npx expo start --web
```

## 📁 Estructura del Proyecto

```
├── app/                    # Rutas de la aplicación (Expo Router)
│   ├── index.tsx          # Pantalla de inicio (Splash)
│   ├── main-menu.tsx      # Menú principal
│   ├── institutional.tsx   # Página institucional
│   ├── web-search.tsx     # Buscador de páginas
│   └── messages/          # Sistema de mensajes
│       ├── index.tsx      # Menú de mensajes
│       ├── form.tsx       # Formulario de registro
│       └── display.tsx    # Visualización de datos
├── components/            # Componentes reutilizables
│   └── ui/               # Componentes de UI
│       ├── Button/       # Componente de botón
│       ├── Input/        # Componente de entrada
│       ├── Header/       # Componente de encabezado
│       └── ...
├── constants/            # Constantes (colores, tipografía, etc.)
├── types/               # Definiciones de TypeScript
├── utils/               # Utilidades (almacenamiento, validación)
└── assets/              # Recursos (imágenes, fuentes)
```

## 🎨 Personalización

### Colores
Los colores institucionales de la UMB están definidos en `constants/Colors.ts`:
- Azul institucional: `#003366`
- Dorado UMB: `#FFD700`

### Componentes UI
Todos los componentes están en `components/ui/` y pueden ser personalizados:
- **Button**: Soporta variantes `filled` y `outline`
- **Input**: Con validación y estados de error
- **Header**: Con navegación hacia atrás opcional

## 📱 Funcionalidades

### Almacenamiento Local
- Usa AsyncStorage para persistir datos
- Utilidades en `utils/storage.ts`
- Claves de almacenamiento definidas como constantes

### Validación de Formularios
- Validación en tiempo real
- Mensajes de error personalizados
- Utilidades de validación en `utils/validation.ts`

### Navegación Web
- WebView integrado para navegación
- Validación automática de URLs
- Manejo de errores de conexión

## 🛠️ Desarrollo

### Agregar Nuevas Pantallas
1. Crear archivo en `app/`
2. Registrar en `app/_layout.tsx`
3. Agregar al menú si es necesario

### Crear Componentes
1. Crear carpeta en `components/ui/`
2. Incluir archivos: `Component.tsx`, `Component.styles.ts`, `index.ts`
3. Exportar en `components/ui/index.ts`

## 📱 Compilación para Producción

### Android APK
```bash
expo build:android
```

### iOS (requiere cuenta de desarrollador)
```bash
expo build:ios
```

## 🎓 Información Académica

**Asignatura**: Desarrollo de Aplicaciones Móviles  
**Universidad**: Universidad Manuela Beltrán  
**Semestre**: [Actualizar según corresponda]  
**Año**: 2024

## 📝 Notas Importantes

1. **Personalización**: Recuerda actualizar toda la información personal en `app/index.tsx`
2. **Logo**: Reemplaza el logo con el oficial de la UMB
3. **Permisos**: La aplicación requiere permisos de internet para el WebView
4. **Almacenamiento**: Los datos se guardan localmente en el dispositivo
5. **Compatibilidad**: Compatible con Android e iOS

## 🆘 Solución de Problemas

### Error de dependencias
```bash
rm -rf node_modules
npm install
# o
yarn install
```

### Problemas con Expo
```bash
expo doctor
expo install --fix
```

### Error de WebView en Android
- Asegúrate de que Android System WebView esté actualizado
- Verifica los permisos de internet en `app.json`

### Problemas de AsyncStorage
```bash
npx expo install @react-native-async-storage/async-storage
```

### Error de navegación
- Verifica que todas las rutas estén registradas en `app/_layout.tsx`
- Asegúrate de usar `expo-router` correctamente

## 📞 Soporte

Para problemas técnicos:
1. Revisa la documentación de [Expo](https://docs.expo.dev/)
2. Consulta la documentación de [React Native](https://reactnative.dev/)
3. Verifica los logs con `npx expo start` y revisa la consola

## ✅ Lista de Verificación Final

Antes de entregar la aplicación, asegúrate de:

- [ ] Actualizar información personal en splash screen
- [ ] Reemplazar logo con el oficial de UMB
- [ ] Probar todas las funcionalidades:
  - [ ] Splash screen (3 segundos de duración)
  - [ ] Navegación del menú principal
  - [ ] Página institucional (carga umb.edu.co)
  - [ ] Buscador de páginas (acepta URLs)
  - [ ] Formulario de mensajes (validación)
  - [ ] Visualización de datos guardados
  - [ ] Botones de navegación hacia atrás
- [ ] Verificar que la app compile sin errores
- [ ] Probar en dispositivo real o emulador

## 🎯 Cumplimiento de Requisitos

✅ **Pantalla de inicio con información requerida**
- Nombre del programa
- Nombre de la asignatura  
- Nombre del integrante
- Logo de la UMB
- Semestre y año
- Docente de la asignatura
- Duración automática y transición al menú

✅ **Menú principal en forma de lista**
- Página Institucional (vincula a UMB)
- Buscar Páginas (navegación por URL)
- Mensajes (sistema completo de registro)

✅ **Sistema de Mensajes con dos actividades**
- Formulario para ingresar información (nombre, apellido, edad)
- Pantalla para mostrar información registrada
- Navegación entre actividades
- Almacenamiento persistente de datos

## 🏆 Características Adicionales Implementadas

- **Validación de formularios** en tiempo real
- **Diseño responsive** y moderno
- **Componentes reutilizables** y modulares
- **Manejo de errores** robusto
- **Almacenamiento local** persistente
- **Navegación fluida** entre pantallas
- **Iconografía** consistente con Ionicons
- **Colores institucionales** de la UMB
- **TypeScript** para mayor robustez del código
- **Estructura escalable** del proyecto