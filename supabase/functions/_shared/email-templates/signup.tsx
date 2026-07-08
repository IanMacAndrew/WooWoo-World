/// <reference types="npm:@types/react@18.3.1" />

import * as React from 'npm:react@18.3.1'

import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Text,
} from 'npm:@react-email/components@0.0.22'

interface SignupEmailProps {
  siteName: string
  siteUrl: string
  recipient: string
  confirmationUrl: string
}

export const SignupEmail = ({
  siteName,
  siteUrl,
  recipient,
  confirmationUrl,
}: SignupEmailProps) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>Welcome to {siteName} ✦ Confirm your email</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={sunSymbol}>✦</Text>
        <Heading style={h1}>Welcome, beautiful soul</Heading>
        <Hr style={divider} />
        <Text style={text}>
          You've taken the first step on your journey with{' '}
          <Link href={siteUrl} style={link}>
            <strong>{siteName}</strong>
          </Link>
          . We're so glad you're here.
        </Text>
        <Text style={text}>
          Please confirm your email (
          <Link href={`mailto:${recipient}`} style={link}>
            {recipient}
          </Link>
          ) to activate your account:
        </Text>
        <Button style={button} href={confirmationUrl}>
          ✦ Verify My Email
        </Button>
        <Text style={footer}>
          If you didn't create an account, you can safely ignore this email.
        </Text>
      </Container>
    </Body>
  </Html>
)

export default SignupEmail

const main = { backgroundColor: '#ffffff', fontFamily: "'Sora', Arial, sans-serif" }
const container = { padding: '40px 30px', maxWidth: '480px', margin: '0 auto' }
const sunSymbol = { fontSize: '36px', textAlign: 'center' as const, color: '#E6A800', margin: '0 0 10px' }
const h1 = { fontSize: '24px', fontWeight: '600' as const, color: '#0D9488', margin: '0 0 8px', textAlign: 'center' as const, letterSpacing: '-0.025em' }
const divider = { borderTop: '2px solid #E6A800', margin: '16px auto 24px', width: '60px' }
const text = { fontSize: '15px', color: '#4B5563', lineHeight: '1.6', margin: '0 0 20px' }
const link = { color: '#0D9488', textDecoration: 'underline' }
const button = { backgroundColor: '#E6A800', color: '#1a1a2e', fontSize: '15px', fontWeight: '600' as const, borderRadius: '8px', padding: '14px 28px', textDecoration: 'none', display: 'block' as const, textAlign: 'center' as const }
const footer = { fontSize: '12px', color: '#9CA3AF', margin: '32px 0 0', textAlign: 'center' as const }
