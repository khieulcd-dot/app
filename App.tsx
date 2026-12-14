import React, { useEffect, useState } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SettingsProvider } from './src/lib/settings';
import type { Route } from './src/types';
import HomeScreen from './src/screens/HomeScreen';
import EditorScreen from './src/screens/EditorScreen';
import CollageScreen from './src/screens/CollageScreen';
import ChatScreen from './src/screens/ChatScreen';
import SettingsScreen from './src/screens/SettingsScreen';

export default function App() {
  const [stack, setStack] = useState<Route[]>([{ name: 'home' }]);
  const go = (r: Route) => setStack((s) => [...s, r]);
  const back = () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
  const replace = (r: Route) => setStack((s) => [...s.slice(0, -1), r]);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (stack.length > 1) {
        back();
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [stack.length]);

  const renderRoute = (route: Route): React.ReactNode => {
  switch (route.name) {
    case 'home':
      return <HomeScreen go={go} />;
    case 'editor':
      return (
        <EditorScreen
          key={route.uri}
          uri={route.uri}
          width={route.width}
          height={route.height}
          onBack={back}
          onOpenSettings={() => go({ name: 'settings' })}
        />
      );
    case 'collage':
      return <CollageScreen onBack={back} onEdit={(p) => replace({ name: 'editor', uri: p.uri, width: p.width, height: p.height })} />;
    case 'chat':
      return (
        <ChatScreen
          genMode={route.genMode}
          onBack={back}
          onOpenSettings={() => go({ name: 'settings' })}
          onEdit={(p) => go({ name: 'editor', uri: p.uri, width: p.width, height: p.height })}
        />
      );
    case 'settings':
      return <SettingsScreen onBack={back} />;
  }
  };

  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <StatusBar style="light" />
        {/* Giữ các màn hình bên dưới để không mất ảnh đang sửa khi mở Cài đặt */}
        {stack.map((r, i) => (
          <View key={i + r.name + ('uri' in r ? r.uri : '')} style={[StyleSheet.absoluteFill, { display: i === stack.length - 1 ? 'flex' : 'none' }]}>
            {renderRoute(r)}
          </View>
        ))}
      </SettingsProvider>
    </SafeAreaProvider>
  );
}
