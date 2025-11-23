import { Ionicons } from '@expo/vector-icons';
import { useFormik } from 'formik';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import * as Yup from 'yup';

const schema = Yup.object({
    name: Yup.string()
        .required('Name is required!')
        .min(2, 'Name must be at least 2 charletters'),
    email: Yup.string()
        .required('Email is required!')
        .email('email is invalid!'),
    password: Yup.string()
        .required('Password is required!')
        .matches(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/, "!!!Regex is not complited!!!"),
    confirmPassword: Yup.string()
        .required('Confirn Password is required!')
        .oneOf([Yup.ref("password")], "Password must match"),

})

const login = () => {

    const [showPass, setShowPass] = useState(false);
    const [showConf, setShowConf] = useState(false);

    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
        },
        validationSchema: schema,
        onSubmit: (values) => {
            console.log(values);
            formik.resetForm()
        }
    })

    return (
        <View style={styles.wrap}>
            <View style={styles.card}>
                <Text style={styles.title}>Registration</Text>

                {/*Name */}
                <TextInput
                    style={styles.input}
                    placeholder='Enter your name'
                    value={formik.values.name}
                    onChangeText={formik.handleChange('name')}
                    onBlur={formik.handleBlur('name')}
                />
                {formik.errors.name && <Text style={styles.error}>{formik.errors.name}</Text>}

                {/*Email */}
                <TextInput
                    style={styles.input}
                    placeholder='Enter your Email'
                    value={formik.values.email}
                    onChangeText={formik.handleChange('email')}
                    onBlur={formik.handleBlur('email')}
                    keyboardType='email-address'
                />
                {formik.errors.email && <Text style={styles.error}>{formik.errors.email}</Text>}

                {/*Pass */}
                <View style={styles.passWrap}>
                    <TextInput
                        style={styles.input}
                        placeholder='Enter your password'
                        value={formik.values.password}
                        onChangeText={formik.handleChange('password')}
                        onBlur={formik.handleBlur('password')}
                        secureTextEntry={!showPass}
                    />
                    <Pressable style={styles.eye} onPress={() => setShowPass(!showPass)}>
                        <Ionicons name={showPass ? 'eye-off' : 'eye'} size={22} />
                    </Pressable>
                    {formik.errors.password && <Text style={styles.error}>{formik.errors.password}</Text>}

                </View>
                {/*Confirm Password */}
                <View style={styles.passWrap}>
                    <TextInput
                        style={styles.input}
                        placeholder='Confirn Password'
                        value={formik.values.confirmPassword}
                        onChangeText={formik.handleChange('confirmPassword')}
                        onBlur={formik.handleBlur('confirmPassword')}
                        secureTextEntry={!showConf}
                    />
                    <Pressable style={styles.eye} onPress={() => setShowPass(!showConf)}>
                        <Ionicons name={showPass ? 'eye-off' : 'eye'} size={22} />
                    </Pressable>
                    {formik.errors.confirmPassword && <Text style={styles.error}>{formik.errors.confirmPassword}</Text>}

                <Pressable style={styles.btn} onPress={formik.handleSubmit as any}>
                    <Text style={styles.btnText}>Register</Text>
                </Pressable>

                </View>
            </View>
        </View>
    )
}

export default login

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ccc',
    padding: 16
  },
  card: {
    width: '90%',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 14
  },
  input: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    padding: 10,
    paddingRight: 40,
    marginBottom: 6
  },
  error: {
    color: 'crimson',
    marginBottom: 8
  },
  passWrap: {
    position: 'relative'
  },
  eye: {
    position: 'absolute',
    right: 12,
    top: 17
  },
  btn: {
    marginTop: 10,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center'
  },
  btnText: {
    color: '#fff',
    fontWeight: '600'
  }
})