import Head from 'next/head'

export default function Home() {
  return (
    <>
      <Head>
        <title>Baddestpage - Social Media Accounts Marketplace</title>
        <meta name="description" content="A modern e-commerce marketplace platform for selling social media accounts" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main style={styles.container}>
        <h1>Welcome to Baddestpage</h1>
        <p>Social Media Accounts Marketplace</p>
        <p style={styles.description}>
          A modern e-commerce marketplace platform for selling social media accounts
        </p>
        <div style={styles.features}>
          <h2>Features</h2>
          <ul>
            <li>Browse and search social media accounts</li>
            <li>Secure account listings with verified sellers</li>
            <li>Real-time inventory management</li>
            <li>Multiple payment methods</li>
            <li>Instant delivery of account credentials</li>
          </ul>
        </div>
      </main>
    </>
  )
}

const styles = {
  container: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    lineHeight: '1.6',
  } as React.CSSProperties,
  description: {
    fontSize: '1.1rem',
    color: '#666',
    marginBottom: '2rem',
  } as React.CSSProperties,
  features: {
    backgroundColor: '#f5f5f5',
    padding: '1.5rem',
    borderRadius: '8px',
    marginTop: '2rem',
  } as React.CSSProperties,
}
