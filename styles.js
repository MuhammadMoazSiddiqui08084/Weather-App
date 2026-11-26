import { StyleSheet, Platform, StatusBar } from 'react-native';

export const colors = {
  bgDark: '#0F172A',       // Slate 900
  cardDark: '#1E293B',     // Slate 800
  textPrimary: '#F8FAFC',  // Slate 50
  textSecondary: '#94A3B8',// Slate 400
  accent: '#38BDF8',       // Sky Blue
  error: '#EF4444'         // Crimson Red
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgDark,
  },
  innerContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 10 : 20,
  },
  searchRow: {
    flexDirection: 'row',
    marginBottom: 24,
    marginTop: 10,
  },
  input: {
    flex: 1,
    backgroundColor: colors.cardDark,
    color: colors.textPrimary,
    height: 52,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#334155',
  },
  searchButton: {
    backgroundColor: colors.accent,
    width: 52,
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerContainer: {
    flex: 1,
    backgroundColor: colors.bgDark,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  errorText: {
    color: colors.error,
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: colors.cardDark,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#334155',
  },
  buttonText: {
    color: colors.textPrimary,
    fontWeight: '600',
  },
  heroCard: {
    alignItems: 'center',
    marginVertical: 20,
  },
  cityName: {
    color: colors.textPrimary,
    fontSize: 32,
    fontWeight: '700',
  },
  conditionText: {
    color: colors.textSecondary,
    fontSize: 18,
    textTransform: 'capitalize',
    marginTop: -4,
  },
  tempText: {
    color: colors.textPrimary,
    fontSize: 72,
    fontWeight: '300',
  },
  weatherIcon: {
    width: 120,
    height: 120,
  },
  matrixGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  matrixCell: {
    backgroundColor: colors.cardDark,
    width: '48%',
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  cellLabel: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: '500',
  },
  cellValue: {
    color: colors.textPrimary,
    fontSize: 22,
    fontWeight: '600',
    marginTop: 4,
  },
  detailsButton: {
    backgroundColor: colors.cardDark,
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#334155',
  },
  detailsButtonText: {
    color: colors.accent,
    fontSize: 16,
    fontWeight: '600',
  },
  detailHeader: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 20,
    marginTop: 10,
  },
  settingstext:{
    fontSize: 20,
    color: colors.textPrimary
  }
});