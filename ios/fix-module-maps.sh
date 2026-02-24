#!/bin/bash

# Fix React Native 0.79.4 module map conflicts
# Run this script after every 'pod install'

cd "$(dirname "$0")"

echo "🔧 Fixing React Native 0.79.4 module map conflicts..."

# Fix react_runtime directory conflicts
echo 'module react_jsitooling { header "React-jsitooling-umbrella.h" export * }' > Pods/Headers/Public/react_runtime/React-jsitooling.modulemap
echo 'module react_runtime_core { header "React-RuntimeCore-umbrella.h" export * }' > Pods/Headers/Public/react_runtime/React-RuntimeCore.modulemap
echo 'module react_runtime_hermes { header "React-RuntimeHermes-umbrella.h" export * }' > Pods/Headers/Public/react_runtime_hermes/React-RuntimeHermes.modulemap

# Fix ReactCommon directory conflicts
echo 'module ReactCommon { header "ReactCommon-umbrella.h" export * }' > Pods/Headers/Public/ReactCommon/ReactCommon.modulemap
echo 'module React_RuntimeApple { header "React-RuntimeApple-umbrella.h" export * }' > Pods/Headers/Public/ReactCommon/React-RuntimeApple.modulemap

# Fix Target Support Files
echo 'module react_jsitooling { header "React-jsitooling-umbrella.h" export * }' > "Pods/Target Support Files/React-jsitooling/React-jsitooling.modulemap"
echo 'module react_runtime_core { header "React-RuntimeCore-umbrella.h" export * }' > "Pods/Target Support Files/React-RuntimeCore/React-RuntimeCore.modulemap"
echo 'module react_runtime_hermes { header "React-RuntimeHermes-umbrella.h" export * }' > "Pods/Target Support Files/React-RuntimeHermes/React-RuntimeHermes.modulemap"
echo 'module ReactCommon { header "ReactCommon-umbrella.h" export * }' > "Pods/Target Support Files/ReactCommon/ReactCommon.modulemap"
echo 'module React_RuntimeApple { header "React-RuntimeApple-umbrella.h" export * }' > "Pods/Target Support Files/React-RuntimeApple/React-RuntimeApple.modulemap"

echo "✨ Module map fixes applied successfully!"
