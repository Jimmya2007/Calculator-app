import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';

export default function App() {
  const [displayValue, setDisplayValue] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [justCalculated, setJustCalculated] = useState(false);

  // Helper: Perform calculation
  const calculate = (a, b, op) => {
    const x = parseFloat(a);
    const y = parseFloat(b);
    if (isNaN(x) || isNaN(y)) return b;
    switch (op) {
      case '+': return (x + y).toString();
      case '-': return (x - y).toString();
      case '×': return (x * y).toString();
      case '/': return y === 0 ? 'Error' : (x / y).toString();
      default: return b;
    }
  };

  // Button actions
  const handlePress = (key) => {
    if (!isNaN(key) || key === '.') { // number or decimal
      if (justCalculated) {
        setDisplayValue(key === '.' ? '0.' : key);
        setJustCalculated(false);
      } else {
        if (key === '.' && displayValue.includes('.')) return;
        setDisplayValue(displayValue === '0' && key !== '.' ? key : displayValue + key);
      }
    } else if (['+', '-', '×', '/'].includes(key)) {
      if (operation && previousValue !== null && !justCalculated) {
        const result = calculate(previousValue, displayValue, operation);
        setPreviousValue(result);
        setDisplayValue('0');
      } else {
        setPreviousValue(displayValue);
        setDisplayValue('0');
      }
      setOperation(key);
      setJustCalculated(false);
    } else if (key === '=') {
      if (!operation || previousValue === null) return;
      const result = calculate(previousValue, displayValue, operation);
      setDisplayValue(result);
      setPreviousValue(null);
      setOperation(null);
      setJustCalculated(true);
    } else if (key === 'AC') {
      setDisplayValue('0');
      setPreviousValue(null);
      setOperation(null);
      setJustCalculated(false);
    } else if (key === '⌫') {
      if (justCalculated) return;
      setDisplayValue((prev) => (prev.length === 1 ? '0' : prev.slice(0, -1)));
    }
  };

  // List of all calculator keys
  const buttons = [
    ['AC', '/', '×', '⌫'],
    ['7', '8', '9', '-'],
    ['4', '5', '6', '+'],
    ['1', '2', '3', '.'],
    ['0', '=']
  ];

  // Button component
  const Button = ({ title }) => {
    let style = styles.numberButton;
    if (title === 'AC') style = styles.acButton;
    else if (['+', '-', '×', '/', '⌫', '.'].includes(title)) style = styles.operatorButton;
    else if (title === '=') style = styles.equalsButton;

    return (
      <TouchableOpacity
        style={[styles.button, title === '0' && styles.zeroButton, style]}
        onPress={() => handlePress(title)}
      >
        <Text style={styles.buttonText}>{title}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" />
      <View style={styles.calculatorContainer}>
        {/* Display */}
        <View style={styles.displayContainer}>
          <Text style={styles.displayText} numberOfLines={1} adjustsFontSizeToFit>
            {displayValue}
          </Text>
        </View>

        {/* Buttons generated from list */}
        <View style={styles.buttonsContainer}>
          {buttons.map((row, i) => (
            <View key={i} style={styles.row}>
              {row.map((key) => (
                <Button key={key} title={key} />
              ))}
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#4C2A85', // purple background
    justifyContent: 'center',
    alignItems: 'center',
  },
  calculatorContainer: {
    width: 370,
    backgroundColor: '#12173A',
    borderRadius: 25,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 10,
    borderWidth: 2,
    borderColor: '#1A1E42',
  },
  displayContainer: {
    backgroundColor: '#0B102D',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    alignItems: 'flex-end',
  },
  displayText: {
    fontSize: 56,
    color: '#fff',
    fontWeight: 'bold',
  },
  buttonsContainer: {
    marginTop: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  button: {
    flex: 1,
    height: 85,
    marginHorizontal: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  zeroButton: {
    flex: 1, // make 0 button larger
  },
  buttonText: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold',
  },
  acButton: {
    backgroundColor: '#F4A100', // yellow
  },
  numberButton: {
    backgroundColor: '#1D3557', // dark blue
  },
  operatorButton: {
    backgroundColor: '#F04C5A', // pink-red
  },
  equalsButton: {
    backgroundColor: '#20C997', // green
    flex: 1,
  },
});
