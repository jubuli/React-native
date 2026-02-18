import { StyleSheet, Dimensions } from 'react-native';
import { Palette } from '@/constants/theme';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Palette.onboardingBackground,
    },
    statusBar: {
        height: 60,
        backgroundColor: Palette.backgroundCard,
        width: '100%',
        position: 'absolute',
        top: 0,
        zIndex: 0,
    },
    safeArea: {
        flex: 1,
    },
    pagerWrapper: {
        flex: 1,
    },
    flatList: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 25,
        paddingTop: 60,
        backgroundColor: 'transparent',
        zIndex: 20,
    },
    backButton: {
        padding: 5,
    },
    skipText: {
        fontSize: 14,
        fontWeight: '800',
        color: Palette.textPrimary,
        letterSpacing: 0.5,
    },
    content: {
        width: width,
        flex: 1,
    },
    textContent: {
        width: '100%',
        alignItems: 'center',
        paddingTop: 30,
        paddingHorizontal: 19,
        zIndex: 10,
        gap: 12,
    },
    welcomeText: {
        color: Palette.weatherBlue,
        fontSize: 18,
        fontWeight: '800',
        textAlign: 'center',
    },
    tagline: {
        fontSize: 32,
        fontWeight: '900',
        color: Palette.textTitle,
        textAlign: 'center',
        lineHeight: 38,
    },
    firstPageImageContainer: {
        position: 'absolute',
        bottom: 0,
        width: width,
        alignItems: 'center',
    },
    fullIllustration: {
        width: width,
        height: height * 0.7,
    },
    illustrationSection: {
        flex: 1,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholderIllustration: {
        width: width * 0.9,
        aspectRatio: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    imagePlaceholderText: {
        fontSize: 12,
        color: Palette.weatherBlue,
        opacity: 0.6,
        marginTop: 10,
        fontWeight: 'bold',
    },
    floatingFooter: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 25,
        paddingBottom: 20,
        zIndex: 30,
    },
    paginationContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    dot: {
        height: 8,
        width: 8,
        borderRadius: 4,
        marginHorizontal: 4,
    },
    activeDot: {
        backgroundColor: Palette.primaryButton,
        width: 20,
    },
    inactiveDot: {
        backgroundColor: Palette.border,
    },
    nextButton: {
        backgroundColor: Palette.primaryButton,
        width: '100%',
        paddingVertical: 18,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    nextButtonText: {
        color: 'white',
        fontSize: 20,
        fontWeight: '800',
    },
});
