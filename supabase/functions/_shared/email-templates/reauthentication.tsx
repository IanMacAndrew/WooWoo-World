/// <reference types="npm:@types/react@18.3.1" />

import * as React from 'npm:react@18.3.1'

import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Text,
} from 'npm:@react-email/components@0.0.22'

interface ReauthenticationEmailProps {
  token: string
}

export const ReauthenticationEmail = ({ token }: ReauthenticationEmailProps) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>Your verification code ✦</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={sunSymbol}>✦</Text>
        <Heading style={h1}>Verification code</Heading>
        <Hr style={divider} />
        <Text style={text}>Use the code below to confirm your identity:</Text>
        <Text style={codeStyle}>{token}</Text>
        <Text style={footer}>
          This code expires shortly. If you didn't request this, you can safely ignore it.
        </Text>
      </Container>
    </Body>
  </Html>
)

export default ReauthenticationEmail

const main = { backgroundColor: '#ffffff', fontFamily: "'Sora', Arial, sans-serif" }
const container = { padding: '40px 30px', maxWidth: '480px', margin: '0 auto' }
const sunSymbol = { fontSize: '36px', textAlign: 'center' as const, color: '#E6A800', margin: '0 0 10px' }
const h1 = { fontSize: '24px', fontWeight: '600' as const, color: '#0D9488', margin: '0 0 8px', textAlign: 'center' as const, letterSpacing: '-0.025em' }
const divider = { borderTop: '2px solid #E6A800', margin: '16px auto 24px', width: '60px' }
const text = { fontSize: '15px', color: '#4B5563', lineHeight: '1.6', margin: '0 0 20px' }
const codeStyle = { fontFamily: "'Sora', Courier, monospace", fontSize: '28px', fontWeight: '700' as const, color: '#E6A800', margin: '0 0 30px', textAlign: 'center' as const, letterSpacing: '4px' }
const footer = { fontSize: '12px', color: '#9CA3AF', margin: '32px 0 0', textAlign: 'center' as const }
