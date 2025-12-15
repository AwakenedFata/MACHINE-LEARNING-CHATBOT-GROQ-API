import './globals.css';

export const metadata = {
  title: 'Chatbot',
  description: 'Chatbot powered by Groq + Llama 3',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}