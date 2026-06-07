# CirclePay Frontend

Professional crypto wallet and DeFi application built with Next.js 14, TypeScript, and Tailwind CSS.

## 🎨 Design System

The frontend uses an AI-optimized design system based on the UI/UX Pro Max skill with:

- **Primary Color**: Green (#22c55e) - Trust, growth, financial health
- **Secondary**: Dark Green (#15803d) - Authority, stability
- **Accents**: Mint (#00d9a3), Lime (#84cc16), Neon (#39ff14)
- **Background**: Black gradient with dark tones
- **Typography**: Inter font family - modern and readable

### Design Patterns

- **Glassmorphism**: Transparent backgrounds with backdrop blur
- **Soft shadows**: Subtle depth without harshness
- **Green glow effects**: Highlights important elements
- **Smooth animations**: 200-300ms transitions
- **Responsive grid**: Mobile-first, scales to desktop

## 🏗️ Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Landing page
│   │   ├── dashboard/            # Main dashboard
│   │   ├── wallet/               # Crypto wallet
│   │   ├── ajo-circles/          # Rotational savings
│   │   ├── vault/                # Time-locked savings
│   │   ├── circleboost/          # Crowdfunding campaigns
│   │   ├── layout.tsx            # Root layout with providers
│   │   └── globals.css           # Global styles & animations
│   ├── components/
│   │   ├── Button.tsx            # Button component
│   │   ├── Card.tsx              # Card container
│   │   ├── Input.tsx             # Form inputs
│   │   ├── Badge.tsx             # Status badges
│   │   ├── Navbar.tsx            # Top navigation
│   │   ├── Footer.tsx            # Footer
│   │   ├── Layout.tsx            # Layout wrapper
│   │   ├── Wallet.tsx            # Wallet feature
│   │   ├── AJOCircles.tsx        # AJO circles feature
│   │   ├── PersonalVault.tsx     # Vault feature
│   │   ├── CircleBoost.tsx       # CircleBoost feature
│   │   └── index.ts              # Component exports
│   ├── contexts/
│   │   └── WalletContext.tsx     # Solana wallet provider
│   ├── hooks/
│   │   ├── useWallet.ts          # Wallet hook
│   │   ├── useContract.ts        # Contract interaction hooks
│   │   └── index.ts              # Hook exports
│   ├── types/
│   │   └── contracts.ts          # TypeScript interfaces
│   ├── utils/
│   │   └── ...                   # Utility functions
│   ├── design-system.md          # Design system documentation
│   └── lib/
│       └── ...                   # Shared libraries
├── tailwind.config.ts            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
├── next.config.js                # Next.js configuration
└── package.json                  # Dependencies
```

## 🚀 Features

### 1. Crypto Wallet
- **Send & Receive**: Secure crypto transfers
- **Asset Management**: Track multiple cryptocurrencies
- **QR Codes**: Easy address sharing
- **Balance Display**: Real-time balance updates
- **Transaction History**: Complete activity log

### 2. AJO Circles
- **Join Communities**: Participate in rotational savings
- **Create Circles**: Start your own savings group
- **Member Management**: Track contributors and payouts
- **Contribution Tracking**: Monitor deposits and cycles
- **Flexible Terms**: Customizable amounts and durations

### 3. Personal Vault
- **Time-Locked Savings**: Automatic lock periods
- **Guaranteed Yields**: APY-based earnings
- **Early Unlock**: Optional emergency access (with penalty)
- **Maturity Notifications**: Alerts when funds ready to withdraw
- **Multiple Vaults**: Create different savings goals

### 4. CircleBoost
- **Community Crowdfunding**: Raise funds for projects
- **Milestone-Based**: Payments tied to achievements
- **Democratic Voting**: Community approves milestones
- **Transparency**: Full evidence submission
- **Support Campaigns**: Contribute to community projects

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS
- **Blockchain**: Solana Web3.js
- **Wallet**: Phantom, Magic Eden (WalletProvider)
- **State Management**: React Context + Hooks
- **Icons**: Heroicons (SVG)
- **UI/UX**: Custom design system (Green + Black theme)

## 📦 Installation

```bash
# Install dependencies
npm install

# Install Solana dependencies
npm install @solana/web3.js @solana/wallet-adapter-react \
  @solana/wallet-adapter-phantom @solana/wallet-adapter-base

# Set up environment variables
cp .env.example .env.local

# Add to .env.local:
NEXT_PUBLIC_SOLANA_RPC_URL=https://api.devnet.solana.com
NEXT_PUBLIC_SOLANA_NETWORK=devnet
```

## 🏃 Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Format code
npm run format
```

Server runs on [http://localhost:3000](http://localhost:3000)

## 🎯 Key Components

### Button Component
```tsx
<Button
  variant="primary" | "secondary" | "danger" | "ghost"
  size="sm" | "md" | "lg"
  isLoading={false}
  fullWidth={false}
>
  Click Me
</Button>
```

### Card Component
```tsx
<Card variant="default" | "glass" | "gradient" hoverable glow>
  <CardHeader>Header</CardHeader>
  <CardContent>Content</CardContent>
  <CardFooter>Footer</CardFooter>
</Card>
```

### Wallet Component
```tsx
<Wallet
  address="9eoG...KpmX"
  assets={walletAssets}
  onSend={handleSend}
  onReceive={handleReceive}
/>
```

## 🔐 Security Features

- **Phantom Wallet Integration**: Hardware wallet support
- **Local Key Storage**: No seed phrases stored in cloud
- **Transaction Verification**: User must approve each tx
- **Rate Limiting**: API throttling
- **HTTPS Only**: Secure communication
- **Content Security Policy**: XSS protection

## 📱 Responsive Design

- **Mobile**: 375px - Optimized for small screens
- **Tablet**: 768px - Touch-friendly interface
- **Desktop**: 1024px+ - Full feature set
- **Wide**: 1440px+ - Premium experience

All components use Tailwind's responsive classes:
```tsx
<div className="grid md:grid-cols-2 lg:grid-cols-3">
  {/* Responsive layout */}
</div>
```

## 🎨 Color Palette

### Primary Green Shades
```
50:  #f0fdf4
100: #dcfce7
200: #bbf7d0
300: #86efac
400: #4ade80
500: #22c55e  ← Main
600: #16a34a
700: #15803d
800: #166534
900: #145231
950: #052e16
```

### Dark Tones
```
800: #1f2937
900: #111827
950: #030712
```

### Semantic Colors
- Success: #10b981
- Warning: #f59e0b
- Danger: #ef4444
- Info: #3b82f6

## 🔗 Contract Integration

### Hooks Usage

```tsx
import { useAJOCircles, usePersonalVault, useCircleBoost } from '@/hooks';

function MyComponent() {
  const { createCircle, loading, error } = useAJOCircles();
  
  const handleCreate = async () => {
    await createCircle({
      name: 'Community Fund',
      description: 'Monthly savings',
      contributionAmount: 100,
      totalRounds: 5,
    });
  };
}
```

### Contract Addresses

Update in `src/types/contracts.ts`:
```tsx
export const CONTRACT_ADDRESSES = {
  AJO_PROGRAM: '...',
  TREASURY_CONTROLLER: '...',
  PERSONAL_VAULT: '...',
  CIRCLEBOOST: '...',
};
```

## 📚 Accessibility

- **WCAG AA Compliance**: Meets accessibility standards
- **Keyboard Navigation**: Full keyboard support
- **Screen Readers**: Proper ARIA labels
- **Color Contrast**: 4.5:1 minimum ratio
- **Focus States**: Visible focus indicators
- **Reduced Motion**: Respects prefers-reduced-motion

## 🚀 Performance

- **Next.js Optimization**: Automatic code splitting
- **Image Optimization**: WebP format, lazy loading
- **CSS-in-JS**: Tailwind purges unused styles
- **Caching**: Smart cache headers
- **Bundle Size**: < 100KB gzipped

## 🤝 API Integration

```tsx
// Example: Fetching wallet transactions
async function fetchTransactions(publicKey: string) {
  const response = await fetch(`/api/transactions/${publicKey}`);
  return response.json();
}

// Example: Creating a circle
async function createCircleAPI(data: CircleData) {
  const response = await fetch('/api/circles', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  return response.json();
}
```

## 📖 Documentation

- [Design System](./src/design-system.md)
- [Component Library](./src/components/)
- [TypeScript Types](./src/types/)
- [Hooks & Utilities](./src/hooks/)

## 🐛 Troubleshooting

### Wallet Not Connecting
- Ensure Phantom wallet is installed
- Check browser console for errors
- Verify correct Solana network selected

### Styles Not Loading
```bash
npm run build
# If still broken, clear cache:
rm -rf .next node_modules
npm install
```

### TypeScript Errors
```bash
npm run type-check
```

## 📄 License

MIT License - See LICENSE file for details

## 🙏 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Submit a pull request

## 📞 Support

- **Docs**: https://circlepay.dev/docs
- **Discord**: https://discord.gg/circlepay
- **Twitter**: @CirclePayApp
- **Email**: support@circlepay.dev

---

**Built with ❤️ using Next.js and Tailwind CSS**
