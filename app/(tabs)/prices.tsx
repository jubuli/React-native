import { View, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';

export default function PricesScreen() {
    return (
        <View style={styles.container}>
            <ThemedText type="title">Prices</ThemedText>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
});
