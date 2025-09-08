import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useRoute } from '@react-navigation/native'

const About = ({  }) => {
    const route = useRoute();
    //  const { postId, postTitle } = route.params;
  return (
    <View>
      <Text>{route.params.postId}</Text>
      <Text>{route.params.postTitle}</Text>
    </View>
  )
}

export default About

const styles = StyleSheet.create({})