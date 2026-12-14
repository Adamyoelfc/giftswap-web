import type { Metadata } from "next";
import { LegalPage, SUPPORT_EMAIL } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Delete your account | GiftSwap",
  description: "How to delete your GiftSwap account and the data that is deleted or kept.",
};

const mail = <a href={`mailto:${SUPPORT_EMAIL}?subject=Delete%20my%20GiftSwap%20account`}>{SUPPORT_EMAIL}</a>;

export default function DeleteAccount() {
  return (
    <LegalPage title="Delete your GiftSwap account" intro="GiftSwap, by adamdev.me. You can delete your account at any time, in the app or by email.">
      <h2>In the app</h2>
      <ol>
        <li>Open GiftSwap and sign in.</li>
        <li>Go to <strong>Profile &rarr; Account settings</strong>.</li>
        <li>Tap <strong>Delete account</strong> at the bottom of the screen and confirm.</li>
      </ol>
      <p>Deletion happens right away and cannot be undone.</p>

      <h2>Without the app</h2>
      <p>
        Email {mail} from the address on your account and ask us to delete it. We delete it within
        30 days and confirm by email.
      </p>

      <h2>What is deleted</h2>
      <p>
        Your name, email, password, @username, photo, birthday, Apple and Google sign-in links, push
        token, wishlists, friends, blocks, interests and notifications. Gifts you claimed are released.
      </p>

      <h2>What is kept</h2>
      <p>
        So other people&apos;s past events still make sense, past events, draw results and chat
        messages stay, shown under &ldquo;Deleted user&rdquo; with nothing that identifies you. Copies
        in server backups are deleted as those backups expire, within 6 months.
      </p>

      <p>More detail in our <a href="/privacy/">Privacy Policy</a>.</p>
    </LegalPage>
  );
}
