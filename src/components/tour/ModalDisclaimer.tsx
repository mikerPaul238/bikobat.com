/* eslint-disable react/no-unescaped-entities */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/no-static-element-interactions */
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Box, Modal, Typography } from "@mui/material";
import useSimpleMediaQuery from "@utils/queryMedia";

function ModalDisclaimer() {
  const { t } = useTranslation();

  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const { isMobile } = useSimpleMediaQuery();

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: isMobile ? "90vw" : "30vw",
    maxHeight: "50vh",
    color: "white",
    bgcolor: "#0C0D13",
    border: "2px solid #F4D56F",
    borderRadius: "24px",
    boxShadow: 24,
    overflow: "auto",
    paddingX: 4,
    paddingY: 2,
  };

  return (
    <div className="tw-flex tw-w-[100%] tw-items-start tw-justify-center">
      <input
        type="checkbox"
        id="disclaimer"
        name="disclaimer"
        value="disclaimer"
        className="tw-mr-3 tw-mt-1 tw-h-6 tw-w-6 tw-accent-black"
      />
      <label
        htmlFor="disclaimer"
        className="tw-text-2xl tw-font-bold tw-uppercase"
      >
        {t("Terms and conditions")}{" "}
        <span onClick={handleOpen} className="tw-point tw-underline">
          {t("Technology License Agreements")}
        </span>
      </label>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography
            id="modal-modal-title"
            variant="h4"
            component="h1"
            sx={{
              textAlign: "center",
              color: "#8ad603",
              textTransform: "uppercase",
            }}
          >
            {t("Terms and conditions")}
          </Typography>
          <Typography
            id="modal-modal-description"
            sx={{ mt: 2, height: "100%", overflow: "auto" }}
          >
            <p>
              End User Technology License Agreement <br />
              1. <b> General </b> <br />
              1.1. This technology license agreement (the "Agreement") governs
              the licensing of the technology and platform (the "Platform") to
              you ("You", "Your" or "Player") by Us. This Agreement should be
              read carefully by You in its entirety prior to Your use of the
              Platform <br />
              1.2. This Agreement incorporates Our privacy policy. By agreeing
              to this Agreement, You confirm that You also accept and agree to
              Our privacy policy (You can review Our privacy policy by clicking
              here). <br />
              1.3. We do not operate and/or manage any Events and/or Plays. You
              may make Plays in connection with Events at Your own discretion
              and risk vis-à-vis other Players; however, such Plays and Events
              are solely the result of Your (and other Players') use of the Site
              and Platform and not the result of any action on behalf of Us. As
              such, We are not responsible in any form and/or manner for such
              activity by You and/or on Your behalf. <br />
              <br />
              2. <b> Definitions </b> <br />
              2.1. In this Agreement, the following words and phrases shall
              (unless the context otherwise requires) have the meanings set out
              beside them: <br />
              • "Event" shall mean any event upon which a Play is available on
              the Platform. <br />
              • "Funds" means the cryptocurrency authorized for use in order to
              make Plays. <br />
              • "Owner" means the owner of the Platform which licenses the
              Platform for Your use in accordance with this Agreement. <br />
              • "Play" shall mean a play You make in respect of an Event. <br />
              • "Site" shall mean any website and/or mobile site and/or mobile
              application via which You can license and use the Platform. <br />
              • "Smart Contract" means the smart contract on the blockchain via
              which the Play is registered, performed and executed. <br />
              • "We", "Our" or "Us" shall mean the Owner, and any of its
              subsidiaries, affiliates, employees, directors, officers, agents,
              suppliers, consultants and contractors. <br />
              <br />
              3. <b> The Agreement and its Binding Effect </b> <br />
              3.1. By using the Site and/or the Platform, You agree to be bound
              by and to act in accordance with this Agreement, as it may be
              updated from time to time, without any reservation. <br />
              3.2. We may change, modify and/or cancel any of the terms of this
              Agreement at any time, at Our sole and absolute discretion, by
              posting the new version of this Agreement on the Site. Any such
              modification will take effect immediately after posting the new
              version of this Agreement on the Site and You will be immediately
              bound by the new version of this Agreement, unless stated
              otherwise by Us when posting such new version. We are not
              obligated to provide You any notification in respect of any such
              new version of this Agreement beyond the posting of the new
              version of this Agreement on the Site. It is Your responsibility
              to visit the Site frequently to make sure You are up to date with
              the latest version of this Agreement and its provisions. If any
              modification is unacceptable to You, Your only recourse is to
              cease using the Platform and the Site. Your continued use of the
              Platform and Site will be deemed binding acceptance of the new
              version of this Agreement. <br />
              3.3. This Agreement supersedes all prior agreements between the
              parties in relation to its subject matter and constitutes the
              entire and whole agreement between You and the Owner. You confirm
              that, in agreeing to accept this Agreement, You have not relied on
              any representation except for any express representation made by
              the Owner in this Agreement. <br />
              <br />
              4. <b> Who is Entitled to Participate </b> <br />
              4.1. You may only use the Platform and Site if You comply with all
              of the following: <br />
              4.1.1. You are at least eighteen (18) years old; and <br />
              4.1.2. You do not violate any law or regulation as a result of
              using the Platform and/or the Site. In this context, You agree
              that if You reside or are present in any jurisdiction that
              prohibits using the Platform and/or Site, You shall not
              participate in the prohibited activity. <br />
              4.2. The Platform and Site are intended for use only for Players
              who are not prohibited by the laws of any applicable jurisdiction
              from using the Platform and/or the Site. The Owner does not intend
              to enable You to contravene applicable law, nor is it responsible
              for the verification of Your compliance with applicable
              legislation. You represent, warrant and agree to ensure that Your
              use of the Site and Platform will comply with all applicable laws,
              statutes and regulations. The offering and/or availability of the
              Site and/or Platform shall not be deemed or interpreted as a
              confirmation as to the legality of the use of the Site and/or
              Platform, nor as an offer or invitation by Us to use the Site
              and/or Platform, if You reside and/or present in a place in which
              such use is currently forbidden by law. You shall be solely
              responsible for determining whether Your use of the Site and/or
              Platform is legal in the place where You live and/or use the Site
              and/or Platform. We make no representations or warranties,
              expressed or implied, concerning the legality of the Platform
              and/or of the Site and/or of any person's use of the Platform
              through the Site, and shall not be responsible for any illegal use
              of the Site and/or Platform by You. It is Your responsibility to
              ensure that You comply with any and all laws applicable to You
              before any use of the Site and/or Platform. You should consult
              with legal counsel in the applicable jurisdiction about the
              legality of Your use of the Site and/or Platform. In addition, as
              We hold no information as to Your residency, citizenship and/or
              location, We can not ascertain what is the applicable legislation
              governing Your use of the Platform and/or Site. More than that,
              given that We only license the Platform to Your use, and do not
              control nor handle the Plays and/or Events, We are not responsible
              for the legality of such Plays and/or Events. <br />
              <br />
              5.{" "}
              <b>
                {" "}
                Representations, Warranties and Commitments of the Player{" "}
              </b>{" "}
              <br />
              5.1. By using the Site and/or Platform, You hereby represent,
              warrant, acknowledge and undertake that: <br />
              5.1.1. it is Your responsibility to read and understand the
              Platform's, Events' and Plays' rules and procedures and You fully
              understand these rules and procedures; <br />
              5.1.2. You understand that the use of the Site and/or Platform
              carries with it a risk of losing Funds; <br />
              5.1.3. You are solely responsible for recording, paying and
              accounting to any relevant governmental, taxation or other
              authority for any tax or other levy that may be payable due to
              Your use of the Site and/or Platform; <br />
              5.1.4. You will use the Site and Platform in good faith towards
              other Players using the Site and/or Platform; <br />
              5.1.5. You will be solely responsible for all Your losses
              resulting from using the Site and/or Platform; <br />
              5.1.6. any Funds You use in connection with the Site and/or
              Platform are not tainted with any illegality and, in particular,
              do not originate from any illegal activity or source; and <br />
              5.1.7. the wallet details You provided in connection with Your use
              of the Site and/or Platform are owned by You. <br />
              5.2. You shall compensate, indemnify and hold Us harmless, from
              and against all direct and indirect claims, liabilities, damages,
              losses, costs and expenses, including legal fees, arising out of
              or in connection with any breach of this Agreement by You and/or
              Your use of the Site and/or Platform. <br />
              <br />
              6. <b> Use of Platform and Site </b> <br />
              6.1. Any Play You make is registered, performed and executed by a
              Smart Contract. The Play is not registered, performed and/or
              executed by the Site and/or Platform. The Site and Platform
              provide a copy of the Play as registered by the Smart Contract.{" "}
              <br />
              6.2. In order to make a Play, You must provide the Platform with
              the access details of Your wallet. Such access will be used by the
              Smart Contract to place a hold on the Funds You wish to use in
              connection with that Play and, to the extent that You lose in a
              Play made in an Event, to transfer such Funds to other Players
              participating in the same Event that won their Plays. You hereby
              irrevocably provide the Smart Contract with access to Your wallet
              and to transfer such Funds in accordance with the provisions of
              this Agreement and the results of the Event. For the avoidance of
              doubt, it is hereby clarified that neither Us nor the Platform
              hold Your or any other Player's Funds, and such Funds remain in
              Your and the other Players' Funds; upon the conclusion of the
              Event, the Funds are automatically transferred according to the
              results of the Event through the implementation of Smart
              Contracts. <br />
              6.3. You may make one or more Plays on any single Event, at your
              discretion. Once You make a Play, it cannot be changed or
              cancelled. <br />
              6.4. If You win in a Play made in an Event, the Smart Contract
              shall deduct a licensing fee from Your winnings and transfer them
              to the Owner; such licensing fee is a fee due to the Owner for the
              use of the Site and Platform. The licensing fee may change from
              time at the sole and absolute discretion of the Owner. <br />
              6.5. You cannot make a Play after the Event is closed. Any Play
              made after the Event is closed is invalid and does not entitle You
              to any payment, save for receipt of the Funds You used in
              connection with that Play. <br />
              6.6. The result of an Event is automatically confirmed by the
              Smart Contract in accordance with a third party feed; such third
              party feed is the sole authoritative source of information to
              determine the results of the Event and is not open to any dispute
              and/or appeal. <br />
              6.7. Immediately upon the end of the Event and the receipt of the
              results of the Event from the third party feed, the results of the
              Event will be published on the Site, and the Funds will
              immediately transferred from the losers to the winners minus the
              licensing fee that will be transferred to the Owner. In an event
              of conflict between the results published on the Site and the
              results registered with the Smart Contract, the latter shall
              prevail. <br />
              <br />
              7. <b> Powers and Authorities of the Owner </b> <br />
              7.1. The Owner reserves the right to cancel, terminate, modify or
              suspend the Site and/or Platform if for any reason, the Site
              and/or Platform is malfunctioning and/or not operating properly,
              including, but not limited to, due to infection by computer virus,
              bugs, tampering or unauthorized intervention, fraud, technical
              failures or any other cause. If any error results in awarding
              winnings to You or in an increase in winnings owed or paid to You,
              You shall not be entitled to these winnings and the winnings shall
              be withdrawn from Your wallet and transferred to other Players.
              You shall have no claims against Us in such regard. <br />
              7.2. The Owner reserves the right to cancel, terminate, modify or
              suspend the Site and/or Platform at its sole discretion;
              including, but not limited to, in respect of a specific Play
              and/or a specific Event. You shall have no claims against Us in
              such regard. <br />
              7.3. The Owner reserves the right to limit, refuse or cancel any
              Play and/or Event, where the Owner believes that any act of fraud
              or any other act of bad faith has been taken against the Owner
              and/or any third party or that otherwise there is any error or
              failure in any Event, Play and/or Smart Contract; including, but
              not limited to, if the Owner reasonably suspects that the
              integrity of the Event has been questioned, whether by You, by any
              person associated with You and/or by any third party. In such
              circumstances You will only be entitled to receive the Funds used
              by You in connection with that Play and/or Event and You will not
              be entitled to any winnings from the applicable Play and/or Event,
              and if any such winnings were transferred to You, such winnings
              will be transferred back to the Players that lost in that Event.
              You shall have no claims against Us in such regard. <br />
              <br />
              8. <b> Reservations Concerning Our Responsibility </b> <br />
              8.1. We are not responsible for any error, omission, interruption,
              deletion, defect, delay in operation or transmission,
              communications line failure, theft or destruction or unauthorized
              access to, or alteration of data or information in respect of
              and/or associated with the Site, Platform and/or Smart Contract
              and/or and any direct or indirect loss which arises from these
              occurrences. We are not responsible for any problems or technical
              malfunction of any network or lines, Wi-Fi, Bluetooth, computers,
              systems, servers or providers, computer equipment, software,
              blockchain, or email on account of technical problems or traffic
              congestion on the internet or at any web site, mobile site or
              mobile application affecting the Site, Platform and/or Smart
              Contract. We shall not be responsible or liable to You in the
              event of systems or communications errors, bugs or viruses
              relating to the Site, Platform and/or Smart Contract which will
              result in damage to Your hardware and/or software and/or data.{" "}
              <br />
              8.2. In no event shall We be liable for any direct, indirect,
              incidental, special or consequential damages or damages for loss
              of profits, revenue, data or use incurred by You or any third
              party, whether in an action for contract or tort, arising from the
              access to, or use of, the Site, Platform, Smart Contract and/or
              otherwise. <br />
              8.3. We shall have no liability with respect to any damage and/or
              loss that was caused due to reliance, of any type, on the
              information or any other publication or content appearing at the
              Site, and You are invited to verify the information published at
              the Site. <br />
              8.4. We shall not be responsible or liable for any actions or
              omissions of internet service provider or any other third party
              which provides You with access to the Site, Platform and/or Smart
              Contract, and/or the provider of the Smart Contract. <br />
              8.5. You will use the Site and Platform at Your own risk, and We
              shall not be responsible for any damage or loss You shall incur as
              a result of modifications, enhancement, termination, suspension or
              discontinuation of the Site, Platform and/or Smart Contract. We
              will not be responsible for any damage or loss You shall incur as
              a result of Your use or reliance on the content of any website,
              mobile site and/or mobile application to which links appear on the
              Site. <br />
              8.6. The Site, Platform, Site's content, Smart Contract and the
              software used in connection therewith are provided "as is", and We
              make no warranty or representation, whether express or implied
              (whether by law, statute, or otherwise), including but not limited
              to implied warranties and conditions of merchantability,
              satisfactory quality, fitness for a particular purpose,
              completeness or accuracy, non-infringement of third parties'
              rights or of applicable laws and regulation in respect of the
              Site, the Platform, Site's content, the software and Smart
              Contract used in connection therewith, or that the Site, the
              Platform, Site's content, the software and Smart Contract used in
              connection therewith will be uninterrupted, timely, secure or
              error-free, or that defects will be corrected, or will be free of
              viruses or bugs or as to results or the accuracy of any
              information through the site or services. <br />
              8.7. Our total and aggregate liability to You in connection with
              the Site, the Platform and otherwise, by contract, tort and/or any
              other legal theory, including where We were informed as to the
              possibility of damages, shall not exceed the sum of USD 100 (one
              hundred US Dollars). <br />
              <br />
              9. <b> Intellectual Property </b> <br />
              9.1. All the rights, including the intellectual property rights
              (i.e., patents, copyright, trademarks, service marks, logos, trade
              names, know-how or any other intellectual property right)
              concerning the Site and the Platform (collectively the "Rights"),
              are and shall remain the sole and exclusive property of the Owner
              and/or any of its licensors. You may not use any of the Rights
              without the express prior written approval of the Owner, except
              pursuant to this Agreement, and You shall not, by using the Site,
              Platform or otherwise, acquire any rights in any of the Rights.
              Without derogating from the above, You are strictly prohibited
              from: (i) copying. redistributing, publishing, reverse
              engineering, decompiling, disassembling, modifying, translating or
              making any attempt to access the source code of the Site and/or
              Platform, (ii) creating derivate works of the source code of the
              Site and/or Platform; (iii) selling, assigning, licensing,
              sublicensing, transferring, distributing the Site, Platform and/or
              Smart Contract, and (iv) making the Site, Platform and/or Smart
              Contract available to any third party. <br />
              <br />
              10. <b> Updates </b> <br />
              10.1. You may receive updates concerning the Site and Platform via
              the applicable social networks. <br />
              <br />
              11. <b> Miscellaneous </b> <br />
              11.1. This Agreement and the relationship between You and Us shall
              be governed by, and construed and interpreted in accordance with,
              the laws of Seychelles, excluding their conflict of law rules and
              provisions, and You irrevocably submit to the exclusive
              jurisdiction of the competent courts of Seychelles with respect to
              any dispute regarding the validity, breach, interpretation,
              performance or otherwise arising out of or in connection with this
              Agreement and the relationship between You and Us. <br />
              11.2. The Owner may transfer or assign any and/or all of its
              rights and obligations hereunder to any third party. You may not
              transfer, assign or pledge in any manner whatsoever any of Your
              rights or obligations under this Agreement. <br />
              11.3. Nothing in this Agreement shall: (i) be construed as
              creating any agency, arrangement, trust of fiduciary relationships
              or any similar relationship between You and Us; (ii) create or
              confer any rights or benefits to any third party, and/or (iii)
              grant You any security interest in any asset of the Owner. <br />
              11.4. We may provide You with notices with respect to or in
              connection with this Agreement in an e-mail and/or through the
              Site, and such notice shall be deemed received by You within 24
              hours from the time it is provided in the aforesaid manner. <br />
              11.5. No failure or delay on Our part in exercising any right,
              power or remedy thereunder shall operate as a waiver thereof, nor
              shall any single or partial exercise of any such right, power or
              remedy preclude any other or further exercise thereof or the
              exercise of any other right, power or remedy. <br />
              11.6. If any provision of this Agreement is held by a court of
              competent jurisdiction to be unenforceable under applicable law,
              then such provision shall be excluded from this Agreement and the
              remainder of this Agreement shall be interpreted as if such
              provision was so excluded and shall be enforceable in accordance
              with its terms; provided, however, that in such event this
              Agreement shall be interpreted so as to give effect, to the
              greatest extent consistent with and permitted by applicable law,
              to the meaning and intention of the excluded provision as
              determined by such court of competent jurisdiction. <br />
              <br />
              12. <b> Language Discrepancies </b> <br />
              12.1. This Agreement has been drafted in the English language. In
              the event of any discrepancy between the meanings of any
              translated versions of this Agreement and the English language
              version, the meaning of the English language version shall
              prevail. <br />
              Version 1.0 – 01/7/2025 <br />
              Valid until further notice <br />
              <br />
              <br />
            </p>
          </Typography>
        </Box>
      </Modal>
    </div>
  );
}

export default ModalDisclaimer;
