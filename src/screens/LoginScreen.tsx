import { Image, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import {logoIcon} from '../assets/index'
import { styles } from '../styles/LoginScreenStyles'

const LoginScreen = () => {
  return (
   <SafeAreaView style={styles.maincontainer}>
     <View>
        <Image  source={logoIcon} style={styles.logoImage} resizeMode='cover'/>
     </View>
     <View style={styles.bottomContainer}>
        <Text style={styles.loginText}>Login On Your Account</Text>
        <View>

        </View>
     </View>

   </SafeAreaView>
  )
}

export default LoginScreen


