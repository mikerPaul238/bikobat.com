import { SetStateAction, useState } from "react";
import { useTranslation } from "react-i18next";
import Subheader from "@components/sub-header/Subheader";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";

function Faq(): JSX.Element {
  const { t } = useTranslation();
  const [faqData, setFaqData] = useState<string>(t("Affiliate Program"));
  const [expanded, setExpanded] = useState("");

  const faqDetail = [
    {
      title: t("Affiliate Program"),
      subTitle: [
        {
          title: t("About the Affiliate Program"),
          details: (
            <>
              <div>
                {t(
                  `Affiliate Program, is a multi-level program that allows players to earn commission on the earnings fees of the friends they refer to the game. The program has three tiers:`,
                )}
              </div>
              <div>
                {t(
                  `• Tier 1: 20% commission on earnings fees of friends referred`,
                )}
              </div>
              <div>
                {t(
                  `• Tier 2: 10% commission on earnings fees of friends referred by Tier 1 referrals`,
                )}
              </div>
              <div>
                {t(
                  `• Tier 3: 5% commission on earnings fees of friends referred by Tier 2 referrals`,
                )}
              </div>
              <div>
                {t(
                  `To become an affiliate, players simply need to connect their digital wallet to the game and create an affiliate link on the "Create Affiliate Link" page. They can then share this link with their friends through various networks and channels. Any friend who joins the game through the link will be connected to the referring player, and the player will receive commission on a daily basis at 12:00 GMT. Earnings can be tracked in the "Affiliate Earnings Report." It's important to note that to maximize earnings as an affiliate, players should make sure their referrals are actively playing the game on a daily basis. This is because commission is only earned on the earnings fees of referred friends. Additionally, there is no limit to the number of affiliates links a player can create, so they can use different links for different networks or marketing channels to optimize their earnings. Note - affiliate commissions only apply to Matic transactions`,
                )}
              </div>
            </>
          ),
        },
        {
          title: t("How do I become an affiliate?"),
          details: t(
            "Becoming an affiliate is simple! All you need to do is connect your digital wallet to the game and create an affiliate link on the LINK MANAGER page. Once you have your link, you can share it with your friends and network on various platforms.",
          ),
        },
        {
          title: t("How much commission can I earn as an affiliate?"),
          details: t(
            "As an affiliate, you will earn a commission on a tiered system. For tier one, you will earn 20% of the earnings fees your friends pay to the game. For tier two, you will earn 10% and for tier three, you will earn 5%.",
          ),
        },
        {
          title: t("How do I maximize my earnings as an affiliate?"),
          details: t(
            "To maximize your earnings, you should make sure your friends and referrals are playing the game on a daily basis. You can also create multiple links and promote them on different social channels or marketing channels to bring in more players.",
          ),
        },
        {
          title: t("How will I receive my affiliate commissions?"),
          details: t(
            "Your commissions will be automatically transferred to your digital wallet on a daily basis at 01:00 GMT. You can view all your earnings in your Affiliate Earnings Report.",
          ),
        },
        {
          title: t("Are there any limits to the number of links I can create?"),
          details: t(
            "There is no limit to the number of links you can create as an affiliate, this way you can maximize your earning potential",
          ),
        },
        {
          title: t(
            "Are the commissions only paid out on my friends' earnings?",
          ),
          details: t(
            "Yes, the commission is based on the earnings fees your friends pay to the game and it will be paid out only when your friends make money.",
          ),
        },
        {
          title: t("How do I check my affiliate earnings?"),
          details: t(
            "You can check your affiliate earnings in the Affiliate Earnings Report, which is available in your account dashboard.",
          ),
        },
        {
          title: t("Can I earn passive income with the affiliate program?"),
          details: t(
            "Yes, the affiliate program allows you to earn a daily passive income based on your friends' earnings fees.",
          ),
        },
        {
          title: t("Is there a limit to how much I can earn as an affiliate?"),
          details: t(
            "There is no limit to how much you can earn as an affiliate, you can earn as much as you can bring players to the game.",
          ),
        },
        {
          title: t(
            "How does the game operate on my website and is it open source?",
          ),
          details: t(
            "The game is powered by blockchain technology and operates through smart contract integration, which means that very little man power is needed to run it on your website. Additionally, our smart contract is open-source, allowing anyone to view and verify its code. This also allows for easy integration via API, making it possible for you to set up a lifetime business. The game is designed to run seamlessly on your website and is fully customizable to match your brand and audience. This means that you can have full control over the game and its features without the need for constant maintenance and monitoring.",
          ),
        },
      ],
    },
    {
      title: t("Win Ratio Daily Tournament"),
      subTitle: [
        {
          title: t("How do I enter the Win Ratio Tournament?"),
          details: t(
            "Simply play a minimum of 50 rounds in a day to automatically participate.",
          ),
        },
        {
          title: t("When does the tournament start?"),
          details: t("The tournament kicks off daily at 00:00."),
        },
        {
          title: t("How is the win ratio calculated?"),
          details: t(
            "Your win ratio is determined by the percentage of successful predictions in your daily trading activity.",
          ),
        },
        {
          title: t("What's the prize breakdown for the Win Ratio Tournament?"),
          details: (
            <>
              <div>
                {t("1st Place: 500 tickets to the weekly and monthly jackpot.")}
              </div>
              <div>{t("2nd Place: 450 tickets")}</div>

              <div>{t("3rd Place: 400 tickets")}</div>

              <div>{t("4th Place: 350 tickets")}</div>

              <div>{t("5th Place: 300 tickets")}</div>

              <div>{t("6th Place: 250 tickets")}</div>

              <div>{t("7th Place: 200 tickets")}</div>

              <div>{t("8th Place: 150 tickets")}</div>

              <div>{t("9th Place: 100 tickets")}</div>

              <div>{t("10th Place: 50 tickets")}</div>
            </>
          ),
        },
        {
          title: t("Where can I check my win ratio?"),
          details: t(
            "Visit the Daily Tournament Leaderboard page for real-time updates.",
          ),
        },
        {
          title: t("When are the tournament results announced?"),
          details: t(
            "Winners for both tournaments are announced at the end of each tournament day.",
          ),
        },
        {
          title: t("When does the Win Ratio Tournament end?"),
          details: t("The tournament ends daily at 23:59."),
        },
        {
          title: t("How do I receive my winning tickets from the Tournament?"),
          details: t(
            "Winning tickets are transfer to winner's profile automatically at the end of the tournament",
          ),
        },
      ],
    },
    {
      title: t("About The Game"),
      subTitle: [
        {
          title: t("How does the game work?"),
          details: t(
            "The game is a decentralized finance (DeFi) platform, which allows players to make predictions on the price of Bitcoin. Players can join pools that predict whether the price will go up or down, and invest a certain amount of Playblock (Matic) to participate. The game uses smart contracts to ensure the integrity and security of the game's results. The final outcome of each round is determined by the expiry rate, which is based on the live market rate of the asset at the time of the round's closing. Profits are distributed to players in the form of the Playblock (Matic) token, which is automatically distributed to their digital wallet.",
          ),
        },
        {
          title: t("How are payouts handled in the Game?"),
          details: t(
            "Payouts are handled automatically by the smart contract and are distributed to the winning players in the form of Playblock (Matic) tokens. These tokens are transferred to the players' digital wallets, and new rounds will not start until all previous round winners have received their earnings",
          ),
        },
        {
          title: t("How does the game ensure security?"),
          details: t(
            "The game utilizes smart contracts on the blockchain network to ensure the integrity and security of all transactions and game results. These smart contracts are transparent and tamper-proof, providing a secure and fair environment for all players. Additionally, the use of digital wallets for investments adds an extra layer of security by requiring players to confirm their transactions.",
          ),
        },
        {
          title: t("Can I access this game on my mobile?"),
          details: t(
            "For the ultimate experience and exclusive benefits, we recommend using the game on our PlayWallet app. It offers seamless integration and additional features tailored for our platform. However, if you prefer, you can still access the game through your Mobile browsers",
          ),
        },
        {
          title: t("Is the game available globally?"),
          details: t(
            "Yes, the game is available globally and can be played on the web 3.0 platform. However, players should check with their local laws and regulations regarding the use of digital assets before playing.",
          ),
        },
        {
          title: t("Key Benefits"),
          details: (
            <>
              <div>
                1.
                {t(
                  "Play-to-earn: Players can earn cryptocurrency through strategic play.",
                )}
              </div>
              <div>
                2.
                {t(
                  "Web3 and decentralized technologies: The platform is built on the latest web3 and blockchain technologies, which allow for a decentralized, secure, and transparent gaming experience.",
                )}
              </div>

              <div>
                3.
                {t(
                  "No intermediaries: Web3 technologies enable peer-to-peer transactions without the need for intermediaries, giving players greater control and autonomy.",
                )}
              </div>

              <div>
                4.
                {t(
                  "Increased security and privacy: The decentralized nature of the platform ensures that player data is kept secure and private.",
                )}
              </div>

              <div>
                5.
                {t(
                  "A skill-based game: the game is a skill-based game that allows players to hone their trading skills.",
                )}
              </div>

              <div>
                6.
                {t(
                  "Multiple pools: The platform offers both Up and Down pools, giving players more options for trading and earning.",
                )}
              </div>

              <div>
                7.
                {t(
                  "Automatic winnings: Winnings are automatically transferred to players' digital wallets, eliminating the need for withdrawals.",
                )}
              </div>

              <div>
                8.
                {t(
                  "Transparent and fair: The platform's smart contract ensures that all rounds are transparent and fair.",
                )}
              </div>

              <div>
                9.
                {t(
                  "High potential returns: Players can earn high returns through strategic play.",
                )}
              </div>

              <div>
                10.
                {t(
                  "A fun and engaging experience: the game is designed to be a fun and engaging experience for players.",
                )}
              </div>
            </>
          ),
        },
        {
          title: t("Monthly Jackpot"),
          details: t(
            "Participation Period: Monthly jackpot runs from every 1st to the 1st of the next month, 12 PM GMT.",
          ),
        },
        {
          title: t("Winner Announcement"),
          details: t(
            "Every Monday at 12 pm GMT on the game website & social Media",
          ),
        },
        {
          title: t("Prize Pools Distribution"),
          details: t(
            "Every 1st of the month or the following Monday at 12 pm GMT on the game website & social Media",
          ),
        },
        {
          title: t("Rules"),
          details: t(
            "Every 1 Matic bet equals 1 ticket. i.e - 5 Matic bet = 5 tickets",
          ),
        },
        {
          title: t("How to Win & conditions to participate:"),
          details: (
            <>
              <div>
                {t(
                  "Collect 5000 tickets a week for a chance to win in all of the prize pools.",
                )}
              </div>
              <div>
                {t(
                  "Collect 2500 tickets a week for a chance to win 2nd, 3rd, 4th, and 5th place prize pools.",
                )}
              </div>

              <div>
                {t(
                  "Collect 1500 tickets a week for a chance to win 3rd, 4th and 5th place prize pools.",
                )}
              </div>

              <div>
                {t(
                  "Collect 750 tickets a week to enter the 4th and 5th place prize pool.",
                )}
              </div>

              <div>
                {t(
                  "Collect 250 tickets a week to enter the 5th place prize pool.",
                )}
              </div>
            </>
          ),
        },
        {
          title: t("Weekly Jackpot"),
          details: t(
            "Participation Period: Weekly jackpot runs from Monday 12 PM GMT to the following Monday 12 PM GMT.",
          ),
        },
        {
          title: t("Winner Announcement"),
          details: t(
            "Every Monday at 12 pm GMT on the game website & social Media",
          ),
        },
        {
          title: t("Super Affiliate Program"),
          details: (
            <>
              <div>{t("Customize Your Campaigns")}</div>
              <div>
                {t(
                  "Make the program work for you: Craft unique links to guide players to any part of the website",
                )}
              </div>

              <div>
                {t(
                  "Make the most of your links: Generate different links for various places like social media",
                )}
              </div>
            </>
          ),
        },
        {
          title: t("Pixel Integration: What's That?"),
          details: (
            <>
              <div>
                {t(
                  "As a Super Affiliate, you have the option to enhance your performance by incorporating a Facebook pixel into your registration process.",
                )}
              </div>
              <div>
                {t(
                  "This small yet powerful piece of code discreetly monitors the actions of your referred players, tracking events such as clicks, registrations, and trades without disrupting their gaming experience.",
                )}
              </div>

              <div>
                {t(
                  "Integrating the pixel provides you with exclusive backstage access to player behavior, offering detailed insights that empower you to optimize your campaigns and make well-informed decisions.",
                )}
              </div>
            </>
          ),
        },
        {
          title: t(
            "Here are some of the events you will be able to see with your pixel:",
          ),
          details: (
            <>
              <div>{t("CONNECT WALLET")}</div>
              <div>{t("DISCONNECT WALLET")}</div>

              <div>{t("TRADE PLACED")}</div>
              <div>{t("PLAY NOW BUTTON")}</div>
              <div>{t("PAGE VIEW")}</div>
            </>
          ),
        },
        {
          title: t("Optimized Tracking"),
          details: (
            <>
              <div>
                {t(
                  "Generate separate links for different social networks, websites, and campaigns for optimized tracking.",
                )}
              </div>
              <div>
                {t(
                  "Gain detailed insights into the performance of your referral link.",
                )}
              </div>

              <div>{t("Such as:")}</div>
              <div>
                {t(
                  "Page Views: Track how many times your referred pages are viewed.",
                )}
              </div>
              <div>
                {t("Click Counts: Count the number of clicks on your link.")}
              </div>
              <div>
                {t(
                  "Active Players: Check how many players are getting involved.",
                )}
              </div>
              <div>
                {t(
                  "Conversion Rate: Know the rate of turning clicks into players.",
                )}
              </div>
              <div>
                {t(
                  "Average Trade: See the average value of trades from referrals.",
                )}
              </div>
              <div>
                {t("Revenue: Keep track of the money your link is making.")}
              </div>
              <div>
                {t(
                  "All this info is organized by country, giving you a clear view. Plus, you can download the data to supercharge your strategy!",
                )}
              </div>
            </>
          ),
        },
        {
          title: t("How to Register"),
          details: t(
            "Visit the Super Affiliate page ,Connect Your Wallet, Start earning!",
          ),
        },
      ],
    },
    {
      title: t("Super Affiliate Program"),
      subTitle: [
        {
          title: t("What is the Super Affiliate Program?"),
          details: t(
            "The Super Affiliate Program is an exclusive opportunity for affiliates to earn more by referring other players to the game. As a Super Affiliate, you enjoy a higher commission of 35% on the earnings fees of your referred players, along with valuable insights. Note - affiliate commissions only apply to Matic transactions",
          ),
        },
        {
          title: t("How do I become a Super Affiliate?"),
          details: t(
            "To become a Super Affiliate, sign up for the program and start sharing your unique referral link. As soon as your friends join through your link, you become a Super Affiliate.",
          ),
        },
        {
          title: t("How do I earn the 35% commission?"),
          details: t(
            "You earn a generous 35% commission on the earnings fees of your referred players. The more players you invite, the higher your commission potential.",
          ),
        },
        {
          title: t("Are there any conditions for earning commissions?"),
          details: t(
            "Players must sign up and actively participate for you to earn commissions. The Super Affiliate Program encourages genuine engagement and player activity.",
          ),
        },
        {
          title: t("What kind of insights do I receive as a Super Affiliate?"),
          details: t(
            "As a Super Affiliate, you gain deep insights into the activity of your referred players. Track their progress, engagement, and more through the Super Affiliate Dashboard.",
          ),
        },
        {
          title: t("Can I refer an unlimited number of players?"),
          details: t(
            "Absolutely! There's no limit to the number of players you can refer. The more, the merrier, and the higher your earning potential.",
          ),
        },
        {
          title: t("How do I access the Super Affiliate Dashboard?"),
          details: t(
            "Connecting to your Super Affiliate Dashboard is seamless. Simply use the wallet you created your referral link with to access the dashboard. No traditional login is required; your wallet connection provides direct and secure access to real-time tracking and detailed insights.",
          ),
        },
        {
          title: t(
            "What is the minimum number of referrals required to participate in the Super Affiliate Program?",
          ),
          details: t(
            "To participate in the Super Affiliate Program, a minimum of 100 player referrals is required. Once you've referred 100 players, you become eligible to enjoy the benefits of the program, including the higher commission and access to the Super Affiliate Dashboard.",
          ),
        },
      ],
    },
    {
      title: t("Monthly Jackpot"),
      subTitle: [
        {
          title: t("When does the monthly jackpot take place?"),
          details: t(
            "The monthly jackpot runs from the 1st to the 31st of each month, 12 PM GMT.",
          ),
        },
        {
          title: t("How are winners announced for the monthly jackpot?"),
          details: t(
            "Winners will be announced every 31st of the month or the following Monday at 12 pm GMT on the game website and social media.",
          ),
        },
        {
          title: t("How are prizes distributed for the monthly jackpot?"),
          details: t(
            "Similar to the weekly jackpot, the winner will be selected randomly using random.org, and winnings will automatically be transferred to the winner's wallet.",
          ),
        },
        {
          title: t("How are tickets earned for the monthly jackpot?"),
          details: t(
            "Each 5 Matic investment equals to 1 ticket. i.e - 25 Matic bet = 5 tickets",
          ),
        },
        {
          title: t(
            "How to win in different prize pools for the monthly jackpot?",
          ),
          details: t(
            "The structure is the same as the weekly jackpot, with specific ticket accumulation criteria for each prize pool.",
          ),
        },
        {
          title: t("How is participation determined for the monthly jackpots?"),
          details: t(
            "Participation is determined by the accumulated number of tickets based on your investment amount throughout the month.",
          ),
        },
        {
          title: t(
            "Can I participate in both weekly and monthly jackpots simultaneously?",
          ),
          details: t(
            "Yes, players can participate in both the weekly and monthly jackpots concurrently.",
          ),
        },
        {
          title: t(
            "Is there a limit to the number of monthly jackpots a player can win?",
          ),
          details: t(
            "No, there is no limit. Players can win multiple monthly jackpots based on their ticket accumulation.",
          ),
        },
        {
          title: t("Is there a cost to participate in the monthly jackpots?"),
          details: t(
            "Similar to the weekly jackpot, there is no additional cost to participateת it's based on your investment amount.",
          ),
        },
        {
          title: t("Can I increase my chances of winning the monthly jackpot?"),
          details: t(
            "Yes, increasing your investment amount and accumulating more tickets increases your chances of winning the monthly jackpot.",
          ),
        },
        {
          title: t(
            "When and how are the monthly winnings transferred to the winners?",
          ),
          details: t(
            "Monthly winnings are transferred on the 31st or the following Monday at 12 pm GMT, automatically to the winner's wallet.",
          ),
        },
        {
          title: t(
            "Can I track my jackpot participation in real-time for the monthly jackpot?",
          ),
          details: t(
            "Yes, players can track their ticket accumulation and jackpot participation in real-time on the game platform.",
          ),
        },
        {
          title: t(
            "Is there a limit on the number of trades I can make to qualify for the monthly jackpots?",
          ),
          details: t(
            "Similar to the weekly jackpot, there is no specific limit on the number of trades; your ticket accumulation is directly linked to your investment amount.",
          ),
        },
      ],
    },
    {
      title: t("Weekly Jackpot"),
      subTitle: [
        {
          title: t("Weekly Jackpot"),
          details: t(
            "The weekly jackpot runs from Monday 12 PM GMT to the following Monday 12 PM GMT.",
          ),
        },
        {
          title: t("How are winners announced?"),
          details: t(
            "Winners will be announced every Monday at 12 pm GMT on the game website and social Feeds.",
          ),
        },
        {
          title: t("How are prizes distributed?"),
          details: t(
            "The winner will be selected randomly using random.org. Once announced, winnings will automatically be transferred to the winner's wallet.",
          ),
        },
        {
          title: t("How are tickets earned for the weekly jackpot?"),
          details: t(
            "Each 5 Matic investment equals to 1 ticket. i.e - 25 Matic = 5 tickets",
          ),
        },
        {
          title: t("How to win in different prize pools?"),
          details: (
            <>
              <div>
                {t(
                  "Collect 2500 tickets a week for a chance to win in all prize pools.",
                )}
              </div>
              <div>
                {t(
                  "Collect 2000 tickets a week for a chance to win 2nd , 3rd , 4th , and 5th place prize pools.",
                )}
              </div>
              <div>
                {t(
                  "Collect 1500 tickets a week for a chance to win 3rd , 4th , and 5th place prize pools.",
                )}
              </div>
              <div>
                {t(
                  "Collect 750 tickets a week for a chance to win 4th and 5th place prize pool.",
                )}
              </div>
              <div>
                {t(
                  "Collect 250 tickets a week for a chance to win 5th place prize pool",
                )}
              </div>
            </>
          ),
        },
        {
          title: t("How is participation determined for the weekly jackpots?"),
          details: t(
            "Participation is determined by the amount of tickets collected based on your investment amount.",
          ),
        },

        {
          title: t(
            "Can I participate in both weekly and monthly jackpots together?",
          ),
          details: t(
            "Yes, players can participate in both the weekly and monthly jackpots at the same time.",
          ),
        },
        {
          title: t(
            "Is there a limit to the number of jackpots a player can win?",
          ),
          details: t(
            "No, there is no limit. Players can win multiple jackpots prizes pools based on their ticket accumulation.",
          ),
        },
        {
          title: t("Is there a cost to participate in the jackpots?"),
          details: t(
            "Participation is based on your investment amount & the Tickets you accumulate; there is no additional cost to participate.",
          ),
        },
        {
          title: t("Can I increase my chances of winning the jackpot?"),
          details: t(
            "Yes, by increasing your investment amount and accumulating more tickets, you increase your chances of winning.",
          ),
        },
        {
          title: t(
            "When and how are the weekly winnings transferred to the winners?",
          ),
          details: t(
            "Weekly winnings are transferred every Monday at 12 pm GMT automatically to the winner's wallet.",
          ),
        },
        {
          title: t("Where does the prize pool for the jackpot come from ?"),
          details: t(
            "The jackpot prize pool is generated from a percentage of the earning fees collected within the game. A portion of these fees is dedicated to the weekly and monthly jackpot prizes, allowing players the chance to win substantial rewards based on their trading activity.",
          ),
        },
        {
          title: t("Can I track my jackpot participation in real-time ?"),
          details: t(
            "Yes, players can track their ticket accumulation and jackpot participation in real-time on the game platform.",
          ),
        },
        {
          title: t(
            "Is there a limit on the number of trades I can make to qualify for the jackpots ?",
          ),
          details: t(
            "There is no specific limit on the number of trades; your ticket accumulation is directly linked to your investment amount.",
          ),
        },
      ],
    },
    {
      title: t("Digital Wallets"),
      subTitle: [
        {
          title: t("What are social game wallets?"),
          details: t(
            "Social wallets are decentralized digital wallets that you can create using your social media accounts. They provide a secure and convenient way to manage your digital assets, and are offered as a third-party service by https://app.tor.us/.",
          ),
        },
        {
          title: t("What is Wallet Connect?"),
          details: t(
            "Wallet Connect is a feature that enables seamless connection between your digital wallet and our game. By scanning a QR code provided through Wallet Connect service, you can instantly access your wallet and enjoy a smooth gaming experience.",
          ),
        },
        {
          title: t("How safe is the social wallet?"),
          details: t(
            "The social wallet is built on Web3 technology, ensuring a high level of security. Despite being connected to your social media and phone number, rest assured that no one else has access to your wallet or personal information.",
          ),
        },
        {
          title: t("How do I get Matic ?"),
          details: t(
            "Acquiring Playblock Matic tokens is made easy through our platform third party service. You can bridge and swap various cryptocurrencies, such as BTC,Matic,ETH, USDT (ERC20 and TRC20), BNB, BUSD, and Solana, to convert them into tokens and credit your in game wallet with Matic .",
          ),
        },
        {
          title: t(
            "How do I purchase Matic tokens with my credit/debit card or bank wire transfer?",
          ),
          details: t(
            "To purchase Playblock Matic tokens, click the wallet icon on the game interface and select the credit or debit card option. You will be redirected to a third-party service to provide your details. Make sure to copy your in-game wallet address and paste it in the external wallet tab, ensuring that the purchased Matic goes to your in-game wallet. Additionally, depending on the currency and country you use, there may also be options available for bank wire transfers to acquire Matic tokens.",
          ),
        },
        {
          title: t("How do I get my private key?"),
          details: t(
            "Accessing your private key is simple. Just log into https://app.tor.us/ with your social account details, and under the settings tab, you will find an option to retrieve your private key. This gives you full control over your wallet.",
          ),
        },
        {
          title: t(
            "How do I transfer funds from my social wallet to other wallets?",
          ),
          details: t(
            "To withdraw funds from your decentralized social wallet, click the wallet icon (next to your balance) on the game interface. Once the wallet window opens, click the send button and add the receiving wallet address. Please note that gas fees from Playblock will incur on these transactions.",
          ),
        },
        {
          title: t(
            "I want to get USDT or BTC or other Crypto instead of MATIC ?",
          ),
          details: t(
            "To receive other cryptocurrencies like BTC and USDT instead of MATIC , you can utilize a third-party service like letsexchange.com to exchange or convert your PlayblockMATIC tokens into different tokens of your choice, including Bitcoin, Ethereum, USDT, and more. This allows you to access a wide range of cryptocurrencies based on your preferences.",
          ),
        },
        {
          title: t("What are the bridging fees?"),
          details: t(
            "Bridge fees are between 1$-10$ depending with crypto you are bridging and the blockchain you use.",
          ),
        },
        {
          title: t("What are the transfer fees?"),
          details: t(
            "Transfer fees are between 0.05c-0.50c depending on the Playblock blockchain. Please note We want to emphasize that this is a non-custodial wallet, giving you full control and responsibility over its management. It is essential to prioritize the security of your private keys and login details. Safeguarding this information is crucial to protect the integrity of your wallet and digital assets. We strongly recommend using this wallet exclusively for in-game purposes and refraining from utilizing it for personal transactions. Please exercise caution and ensure the confidentiality and safety of your wallet data.",
          ),
        },
        {
          title: t("What is the role of Playblock (MATIC) in the game?"),
          details: t(
            "Playblock (MATIC) is the digital currency used in the game for all investments and payouts. Players must have a sufficient amount of Playblock (MATIC ) in their digital wallet in order to participate in the game and will receive any profits in the form of Playblock (MATIC) as well. It is also used to pay for the fees associated with the smart contract on the blockchain.",
          ),
        },
        {
          title: t("How is the game On-chain?"),
          details: t(
            "This game is on-chain because it utilizes smart contracts on a blockchain network, specifically the Playblock (MATIC) network. This means that all transactions and game results are recorded and stored on the blockchain, providing transparency, immutability, and security for the game. On-chain also allows for decentralized, trustless, and automatic execution of the game's rules, without the need for a centralized authority.",
          ),
        },
        {
          title: t("How is this game a DeFi Application?"),
          details: t(
            "This game is a DeFi application because it utilizes smart contracts on the blockchain to securely and transparently handle player balance, payouts, and game results. The use of the decentralized and trustful nature of the blockchain allows for a fair and open financial system where players have full control over their transaction. Additionally, the use of the Playblock (MATIC) token as the means of investment and payout furthers the DeFi nature of the game, as it is a decentralized and programmable digital asset.",
          ),
        },
        {
          title: t(
            "What is a TX hash in relation to the game and what information does it provide?",
          ),
          details: t(
            "A TX hash in relation to the game refers to a transaction hash, which is a unique identifier for a specific transaction on the blockchain network. The TX hash in the game allows players to see the details of the smart contract for a particular round, including the rates, direction, number of players in the pool, and amounts. The information provided by the TX hash helps players to track their transactions and understand the details of the rounds they have participated in.",
          ),
        },
        {
          title: t("What are the swap fees?"),
          details: t(
            "The swap fee is 2.5% of the amount being swapped, with a maximum fee of $3 per transaction. Please note that these fees are subject to change and may vary based on the specific assets being traded and the size of the transaction.",
          ),
        },
        {
          title: t("Please Note"),
          details: t(
            "We want to emphasize that this is a non-custodial wallet, giving you full control and responsibility over its management. It is essential to prioritize the security of your private keys and login details. Safeguarding this information is crucial to protect the integrity of your wallet and digital assets. We strongly recommend using this wallet exclusively for in-game purposes and refraining from utilizing it for personal transactions. Please exercise caution and ensure the confidentiality and safety of your wallet data.",
          ),
        },
      ],
    },
    {
      title: t("Trading Rules"),
      subTitle: [
        {
          title: t("How do I start playing the game?"),
          details: t(
            "To start playing, you will need to connect your digital wallet, such as MetaMask or Coinbase Wallet. If you do not have a digital wallet, you will be prompted to create one. Once connected, ensure that you have a sufficient amount of Playblock (MATIC) in your wallet to make investments in the game. Once you have these requirements, you can start placing trades.",
          ),
        },
        {
          title: t("How do I join a pool?"),
          details: t(
            `To join a pool, you can click on either the "Up" or "Down" button on the game interface. This will send a request to your digital wallet (Meta mask or Coinbase) to join a smart contract for the selected pool. You will then need to confirm the transaction in your digital wallet before being added to the pool.`,
          ),
        },
        {
          title: t("How are the round results determined in the game?"),
          details: t(
            "The round results are determined by the End Price, which is the value of the underlying asset at the end of the round. If the End price is higher than the Start price, players in the Up pool will win, and if the End Price is lower, players in the Down pool will win.",
          ),
        },
        {
          title: t("How are profits distributed in the game?"),
          details: t(
            "After a round has closed and the results have been determined, the smart contract will automatically transfer the profits to the digital wallets of the winning pool players. These earnings will be in the form of PlayBlock (MATIC) tokens. The game will not start a new round until all previous round winners have received their profits.",
          ),
        },
        {
          title: t("Can I invite friends to play?"),
          details: t(
            "Yes, you can invite friends to play the game. By referring them to the game, you can earn commission from the fee of their winning trades. The commission will be automatically transferred to your digital wallet without the need to wait for it.",
          ),
        },
        {
          title: t(
            "What are the earning fees in the game and how are they calculated?",
          ),
          details: t(
            "The earning fee is a percentage of the total winnings that is taken as a commission by the game. The percentage ranges from 5-10% depending on the pool and the gas fees involved. This fee is used to cover the costs of maintaining and operating the game, as well as to provide a revenue source for the game's developers. The earning fee percentage for each pool can be found in the pool details. players should be aware of this fee when calculating their potential returns.",
          ),
        },
        {
          title: t(
            "What is the price feed source used for determining rates in the game?",
          ),
          details: t(
            "The game utilizes price feeds provided by the top 3 crypto exchanges to ensure accurate and reliable pricing information.",
          ),
        },
        {
          title: t("Why is DxFeed used in the game?"),
          details: t(
            "The use of DxFeed helps to ensure the accuracy and reliability of data used in the game. It helps prevent manipulations and arbitrage by providing real-time, high-quality financial market data. This helps to ensure fair gameplay and results for all players, making the game more trustworthy and secure for all participants.",
          ),
        },
      ],
    },
    {
      title: t("System Terms"),
      subTitle: [
        {
          title: t("What is Up pool?"),
          details: t(
            "The UP pool is one of the two pools players can join in the game. Players who believe the price of the asset will be higher than the start price at the end of the round will join the UP pool.",
          ),
        },
        {
          title: t("What is Down Pool?"),
          details: t(
            "The Down pool is one of the two pools players can join in the game. Players who believe the price of the asset will be lower than the Start price at the end of the round will join the Down pool.",
          ),
        },
        {
          title: t("What is the Start Price?"),
          details: t(
            "The Start price is the price at which the pool closes for new trades. The round is then waiting for the End Price, which is determined by the live market Price of the asset at the time of the round's closing. If the End Price is higher than the Start price, the up pool wins, and if it is lower, the down pool wins.",
          ),
        },
        {
          title: t("What is the End Price and how is it determined?"),
          details: t(
            "The End price is the live market price of the asset at the time of the round closing. It is used to determine the outcome of the round and which pool wins, based on whether the End Price is higher or lower than the Start price.",
          ),
        },
        {
          title: t("What is considered a round in the game?"),
          details: t(
            'A round in the game refers to a full cycle of play, during which players can place trades and join either the "Up" or "Down" pool. The round is divided into two parts: the time when players can place trades, and the time when the pools are closed and waiting for the End Price from the live market. At the end of the round, the outcome is determined based on whether the End Price is higher or lower than the Start price.',
          ),
        },
        {
          title: t("What is win ratio?"),
          details: t(
            "The win ratio is a multiplier that shows the potential return on a player's investment if this pool is the winner.",
          ),
        },
        {
          title: t("What is Down Pool Payout?"),
          details: t(
            'The Down Pool Payout % is the percentage of the total pool investment that will be distributed to players who have chosen the "Down" option and their prediction is correct. This amount is calculated based on the total amount invested in the Up pool divided by the total investment in the Down pool minus the earning fees (Please note that due to latency, the payout percentage may vary slightly. Please rest assured that the correct payout percentage is also shown on the block for that round).',
          ),
        },
        {
          title: t("What is Up Pool Payout?"),
          details: t(
            'The Up Pool Payout % is the percentage of the total pool investment that will be distributed to players who have chosen the "Up" option and their prediction is correct. This amount is calculated based on the total amount invested in the Down pool divided by the total investment in the Up pool, minus the earning fees (Please note that due to latency, the payout percentage may vary slightly. Please rest assured that the correct payout percentage is also shown on the block for that round).',
          ),
        },
        {
          title: t('What happens during the "Waiting for mining" stage?'),
          details: t(
            "Waiting for mining is the process of closing and validating all pool transactions and directions on the blockchain smart contract. This process ensures the integrity and security of the game's results. At this stage, no more trades can be placed and players must wait for the final outcome to be determined.",
          ),
        },
        {
          title: t('What does the "Up" button do?'),
          details: t(
            'By clicking the "Up" button, you are sending a request to your digital wallet to join the smart contract for the Up pool. You will need to confirm the transaction on your digital wallet before you are added to the pool.',
          ),
        },
        {
          title: t('What does the "Down" button do?'),
          details: t(
            'By clicking the "Down" button, you are sending a request to your digital wallet to join a smart contract for the Down pool. You will need to confirm the transaction on your digital wallet before you are added to the pool.',
          ),
        },
        {
          title: t("Where can I find the result for the previous rounds?"),
          details: t(
            'The outcome of each round can be seen in the "Last Results" section of the game interface. It will indicate whether the rate increased or decreased and also which pool has won. You can also click on the transaction hash to see the round on the blockchain ledger.',
          ),
        },
        {
          title: t(
            "How can I view the amount of Playblock (Matic) I have invested in a pool?",
          ),
          details: t(
            'To view the amount of (Matic) you have invested in a pool, you can check the "Your Investment" field on the game\'s interface. This field will show you the total amount of Playblock (Matic) you have invested in the current pool. You can also see your total investment in the pool under your avatar in the pool you joined.',
          ),
        },
        {
          title: t("What is Matic balance in the game?"),
          details: t(
            "Matic balance refers to the amount of Playblock (Matic) tokens that a player has in their digital wallet. These tokens can be used to participate in in-game activities.",
          ),
        },
        {
          title: t('What does the "Min trade" Button do?'),
          details: t(
            'The "Min trade" button sets the minimum trade amount to enter the pool. This feature allows players to easily and quickly participate in the game without manually having to calculate the minimum trade amount.',
          ),
        },
        {
          title: t('What does the "Max trade" Button do?'),
          details: t(
            'The "Max trade" button sets the maximum trade amount to enter the pool. This feature allows players to quickly and easily invest the maximum amount without manually having to calculate it.',
          ),
        },
        {
          title: t("Where can I find my trading history?"),
          details: t(
            'You can find your trading history by clicking on the main menu and selecting the "Trading History" option. This will display a list of all of your previous trades, including the date and time of the trade, the asset, and the outcome (win or loss). Additionally, you can also view the transaction hash for each trade, which can be used to view the trade on the blockchain ledger.',
          ),
        },
      ],
    },
  ];

  const handleChange = (e: { target: { value: SetStateAction<string> } }) => {
    setFaqData(e.target.value);
    setExpanded("");
  };

  const handleExpandClick =
    (panel: string) => (_event: any, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : "");
    };

  const filterFaq = faqDetail.filter((item) => item.title === faqData);
  return (
    <div>
      <Subheader title={t("FAQ")} showButton={false} />
      <div className="leaderboard">
        <Select
          value={faqData}
          onChange={handleChange}
          inputProps={{
            "aria-label": "faq",
            MenuProps: {
              MenuListProps: {
                sx: {
                  backgroundColor: "#18191F",
                },
              },
            },
          }}
          sx={{
            backgroundColor: "#18191F",
            borderRadius: "10px",
            width: "20em",
            textAlign: "center",
            border: "1px solid #0C0D13",
            "& .MuiOutlinedInput-input": {
              paddingRight: "10px!important",
            },
          }}
          // eslint-disable-next-line react/no-unstable-nested-components
          IconComponent={() => (
            <img
              src="/svg/icons/Vector.svg"
              className="vector tw-mr-5"
              alt="Vector"
            />
          )}
        >
          {faqDetail.map((item, index) => (
            // eslint-disable-next-line react/no-array-index-key
            <MenuItem key={`select-language-${index}`} value={item.title}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  color: "white",
                  padding: "5px",
                  justifyContent: "center",
                }}
              >
                <div>{t(item.title)}</div>
              </Box>
            </MenuItem>
          ))}
        </Select>
      </div>
      {filterFaq.length > 0 &&
        filterFaq[0].subTitle.map((item: any, index: number) => (
          <Accordion
            sx={{ marginBottom: "1px" }}
            // eslint-disable-next-line react/no-array-index-key
            key={`filter-${index}`}
            expanded={expanded === `panel${index}`}
            onChange={handleExpandClick(`panel${index}`)}
          >
            <AccordionSummary
              expandIcon={
                <img
                  src="/svg/icons/Vector.svg"
                  className="language-icon"
                  alt=""
                />
              }
              aria-controls="panel2-content"
              id="panel2-header"
              sx={{
                backgroundColor: "#18191F",
                color: "white",
              }}
            >
              <Typography>{item.title}</Typography>
            </AccordionSummary>
            <AccordionDetails
              sx={{ backgroundColor: "#0C0D13", color: "white" }}
            >
              <Typography sx={{ textAlign: "left" }}>{item.details}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
    </div>
  );
}

export default Faq;
