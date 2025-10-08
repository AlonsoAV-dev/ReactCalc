import { Platform, Text, View } from 'react-native'

import { useFonts } from 'expo-font'
import { Slot } from 'expo-router'
import {StatusBar} from 'expo-status-bar'

import * as NavigationBar from 'expo-navigation-bar';

import { globalStyles } from '@/styles/global-styles'


const isAndroid = Platform.OS === 'android';

if(isAndroid){
    NavigationBar.setBackgroundColorAsync('black');
}




const Layout = () => {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf')
  });

  if (!loaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Cargando fuente...</Text>
      </View>
    );
  }

  return (
    <View style={globalStyles.background}>
      <Slot />
      <StatusBar style='light'/>
    </View>
  );
}

export default Layout;