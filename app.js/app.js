import {View, Text, StyleSheet} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App(){
  return(
    <View style={styles.container}>
      <Text style={styles.text}>Hello World</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: '#2f0b6849',
  },
  text: {
    marginTop: 50,
    // (cut off in the screenshot — there's likely more here)
  },
});