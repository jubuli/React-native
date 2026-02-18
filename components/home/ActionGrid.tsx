import React from 'react';
import { StyleSheet, View, Image, TouchableOpacity, Dimensions } from 'react-native';
import { ThemedText } from '@/components/ui';
import { MENU_ITEMS } from '@/constants/mocks';
const { width } = Dimensions.get('window');

export default function ActionGrid() {
    return (
        <View style={styles.gridContainer}>
            {MENU_ITEMS.map((item) => (
                <TouchableOpacity key={item.id} style={styles.gridItem}>
                    <View style={styles.imageContainer}>
                        <Image source={item.image} style={styles.iconImage} resizeMode="contain" />
                    </View>
                    <View style={styles.textContainer}>
                        <ThemedText style={styles.gridLabel}>{item.title}</ThemedText>
                    </View>
                </TouchableOpacity>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        marginVertical: 16,
    },
    gridItem: {
        width: (width - 48) / 2, // 2 items per row with gap
        height: 140, // Fixed height for consistency
        backgroundColor: '#fff',
        borderRadius: 12,
        marginBottom: 16,
        overflow: 'hidden', // Ensures inner views respect border radius
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    imageContainer: {
        flex: 1, // Takes up remaining space (approx 70-75%)
        backgroundColor: '#EAF9FF', // Light blue background from screenshot
        justifyContent: 'center',
        alignItems: 'center',
    },
    textContainer: {
        height: 40, // Fixed height for text area
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        borderTopWidth: 0, // No border needed between sections
    },
    iconImage: {
        width: 60,
        height: 60,
    },
    gridLabel: {
        fontSize: 14,
        fontWeight: 'bold', // Bold text as per design
        textAlign: 'center',
        color: '#000',
    },
});
