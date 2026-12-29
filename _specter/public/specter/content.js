const site='https://ap0k4l1p5.github.io/', paths=site+'content/pages/folder/', git='https://github.com/Ap0k4L1p5/'
const library={
 WriteUp:[
 ['HackTheBox - Admirer','https://github.com/Hackplayers/hackthebox-writeups/blob/master/machines/Admirer/HTB-Admirer_AE13.pdf'],
 ['HackTheBox - Cap',git+'hackthebox-writeups/blob/master/machines/Cap/HTB-Cap_AE13.pdf'],
 ['HackTheBox - Cryptohorrific',git+'hackthebox-writeups/blob/master/challenges/mobile/HTB-Cryptohorrific_AE13.pdf'],
 ['HackTheBox - USB Ripper',paths+'walkthrough/USBRipper/usbripper.html'],
 ['HackTheBox - Reminiscent',paths+'walkthrough/reminiscent/reminiscent.html'],
 ['Mobile Assessment Security Scanning Application (MASSA) Penetration Testing',site+'ms.html'],
 ['Extremely Vulnerable Android Labs (EVABS) Walkthrough using Mobexler',git+'Ap0k4L1p5.github.io/blob/master/_content/EVABS_walkthrough_AE13.pdf'],
 ['Musichack Hackathon Challenge by Mintbean',paths+'musichack/index.html']],
 Medium:[['test',paths+'walkthrough/usbripper/index.md'],['My First Critical Finding in the Industry','https://medium.com/@apokalips/first-critical-finding-in-the-industry-da60bd13e02a?source=user_profile---------0----------------------------']],
 Research:[
 ['A Survey On Deception Techniques For Securing Web Application','https://www.researchgate.net/publication/335499433_A_Survey_on_Deception_Techniques_for_Securing_Web_Application'],
 ['Overview of Malaysia Digitial Identity Initiative','https://www.cybersecurity.my/data/content_files/12/2090.pdf'],
 ['Extreme Vulnerable Android Labs Application: Study Reviews','https://hakin9.org/product/socmint-for-hackers/'],
 ['iPhone Bug Breaks Down Wi-Fi Features','https://www.cybersecurity.my/data/content_files/12/2246.pdf'],
 ['Explanation of benefits using Mobexler (Malay)','https://youtu.be/Ti1eGmsS_gw'],
 ['POS Environment and EFT Terminal Penetration Testing Checklist',site+'eft.html']]
}
const profiles=[['Hack The Box','https://profile.hackthebox.com/profile/019fcfbd-0ba6-7277-bd48-499315bcd77c','box'],['TryHackMe','https://tryhackme.com/p/Ap0k4L1p5','cloud'],['HackerRank','https://www.hackerrank.com/aliferfan','rank']]
const socials=[['Twitter','Prof. Apokalips','https://twitter.com/ap0k4l1p5'],['LinkedIn','Ap0k4L1p5','https://ap0k4l1p5.github.io/me.html'],['Medium','Prof. Apokalips','https://medium.com/@apokalips'],['Steam','Prof. Apokalips','https://steamcommunity.com/id/profapokalips/'],['Email','Prof. Apokalips','mailto:prof.apokalips@protonmail.com']]
const skills=[
 ['Languages.','code',[['C++','cpp'],['Bash','bash'],['Python','python'],['Java','java'],['JavaScript','js']]],
 ['Tools.','tools',[['VirtualBox','vb'],['ARTEX','artex'],['Docker','docker'],['Genymotion','genymotion'],['Wireshark','ws'],['Linux','linux'],['Photoshop','ps']]],
 ['Operating Systems.','monitor',[['GitHub','github'],['Windows','win'],['Kali Linux','kali'],['Ubuntu','ubuntu'],['BlackArch','ba'],['Android','android']]],
 ['Solutions.','layers',[['CrowdStrike','crowdstrike'],['Exaforce','exaforce'],['Abnormal','abnormal'],['Upwind','upwind'],['Wiz Platform','wiz'],['Google Cloud','gs']]]
]
const tagline='F0r3SeEn 7hE FOr3t01d.',intro='Comrade, render yourself in liberty to reconnoitre here.'
const icons={
 WriteUp:'M5 3h10l4 4v14H5z M14 3v6h5M8 13h8M8 17h6',
 Medium:'M2 5l3 3v9l-3 2h6l-2-2V8l5 11h1l5-12v10l-2 2h7l-2-2V7l2-2h-6l-4 9-4-9z',
 Research:'M8 3h8M10 3v7L4 19Q3 21 6 21h12q3 0 2-2l-6-9V3M8 14h8',
 code:'M7 7l-5 5 5 5M17 7l5 5-5 5M14 3l-4 18',
 tools:'M14 5q3-4 7-2l-4 4 1 2 4-3q1 7-6 7L7 22l-4-4 9-9q-1-2 2-4ZM3 3l4 1 3 4-2 2-4-3zM14 16l5 5 2-2-5-5',
 monitor:'M2 4h20v13H2zM8 21h8M12 17v4M6 8l2 2-2 2m5 0h3',
 box:'M12 2l10 5v10l-10 5-10-5V7zM2 7l10 5 10-5M12 12v10',
 cloud:'M7 18a5 5 0 1 1-1-10 6 6 0 0 1 11 2 4 4 0 1 1 1 8Z',
 rank:'M12 1l10 6v10l-10 6-10-6V7ZM9 8v8m6-8v8M9 12h6',
 mail:'M2 5h20v14H2zM2 6l10 7L22 6',
 folder:'M2 5h8l2 3h10v12H2z',
 user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
 layers:'M12 2L1 8l11 6 11-6zM2 12l10 6 10-6M2 16l10 6 10-6',
 copy:'M8 8h12v13H8zM4 16V3h11',check:'M3 11l6 6L21 5',close:'M5 5l14 14M19 5L5 19',hide:'M4 9l8 7 8-7',pause:'M8 5v14m8-14v14',play:'M7 4l12 8-12 8z',term:'M4 5l7 7-7 7m8 0h8',menu:'M3 7h18M3 17h18',phone:'M6 2h12v20H6zM11 19h2',desktop:'M2 4h20v13H2zM8 21h8M12 17v4'}
const icon=n=>`<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[n]}"/></svg>`
const logo=`<svg class="logo" viewBox="0 0 48 48" aria-hidden="true" fill="currentColor">
 <path fill-rule="evenodd" d="M15 3h18l8 5 4 10-2 10-5 6-4 1v7l-4 3h-3v-7h-2v7h-3v-7h-2v7h-3l-4-3v-7l-5-1-4-6-2-10 4-10Z M8 16l13 5-2 7-6 1-5-4Z M39 16l-13 5 2 7 6 1 5-4Z M23.5 26l-4 8 4-1 4 1Z"/>
 <path fill="var(--green,#42e5ae)" d="m10 20 9 3-1 2-6-1zm27 0-9 3 1 2 6-1z"/></svg>`
