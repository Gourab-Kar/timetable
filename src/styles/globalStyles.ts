import { StyleSheet } from 'react-native';

export const globalStyles = StyleSheet.create({
  flex: {
    display: 'flex'
  },
  scrollContainer: {
    flexGrow: 1
  },
  fullCenter: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  h2: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#111827',
  },
  h3: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#111827',
  },
  h4: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#111827',
  }
});