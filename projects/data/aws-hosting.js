// =====================================================================
//  PROJECT: AWS Hosting & Storage (client website hosted and managed on AWS)
//  Images are in:  images/projects/aws-hosting/
//  IDs, IP addresses, names and account numbers are hidden in the screenshots.
// =====================================================================
PROJECTS.push({

  // ---- Basics ----------------------------------------------------
  id: 'aws-hosting',
  title: 'AWS Hosting & Storage',
  tag: 'Web · AWS',
  type: 'Cloud hosting',
  shape: 'wide',              // wide screenshots (browser style)
  link: '',
  linkLabel: 'Visit live site',
  note: 'This is a live client setup, so all identifying details in the screenshots are hidden.',

  // ---- Short texts -----------------------------------------------
  summary: 'A client website hosted on AWS EC2 behind a load balancer, with IP-restricted access rules, backups and managed S3 and Glacier storage.',
  tagline: 'I host and manage a client\'s website on AWS: a secured EC2 server behind a load balancer, access limited to approved IP addresses, and the company\'s data kept in the right S3 storage type.',

  // ---- Details bar -----------------------------------------------
  role: 'Cloud setup and management',
  timeline: '4 months',
  status: 'Live, managed by me',

  // ---- Story -----------------------------------------------------
  overview: 'I host a client\'s website on AWS and manage the whole setup myself. The site runs on an EC2 instance that has internet access, with a load balancer attached in front of it. The load balancer adds a layer of security and lets me monitor the activity and health of the server.<br><br>Access is locked down with security group inbound rules: each port is opened only to specific IP addresses, with one rule for each approved endpoint, so only trusted locations can connect. I also manage the client\'s S3 buckets and keep the company\'s data in the right bucket type for how it is used, including Glacier for long-term archives. Regular snapshots of the server volumes keep backups ready if anything needs to be restored.',
  challenge: 'A business website and its data need to stay online, be reachable only by the right people and places, and be stored in a way that keeps costs sensible, without a full-time operations team.',
  solution: 'A single EC2 server behind a load balancer for traffic, health checks and monitoring, tight IP-based inbound rules for access, snapshots for backups, and S3 with the right storage class, including Glacier, for the company\'s data.',

  // ---- Key features ----------------------------------------------
  features: [
    { title: 'EC2 web server', text: 'The website runs on an EC2 instance with a fixed Elastic IP address and internet access.' },
    { title: 'Load balancer', text: 'A load balancer sits in front of the server for security, and lets me monitor activity and the health of the server.' },
    { title: 'IP-based access rules', text: 'Inbound rules open a port only to a specific IP address, one rule per approved endpoint.' },
    { title: 'S3 bucket management', text: 'The company\'s data is organised into the buckets and storage types it needs.' },
    { title: 'Glacier archiving', text: 'Data that is rarely used moves to Glacier, which keeps long-term storage cheap.' },
    { title: 'Snapshots and backups', text: 'Regular snapshots of the server volumes make it possible to restore or clone the server.' }
  ],

  // ---- App walkthrough ---------------------------------------------
  walkthrough: [
    { image: '01-ec2-instance.webp', title: 'The EC2 server', text: 'The instance that runs the website, with its state, network setup, storage and fixed Elastic IP address. IDs, addresses and names are hidden in this screenshot.' },
    { image: '02-security-group-rules.webp', title: 'Inbound rules for specific IPs', text: 'The security group lists 31 inbound rules. Each one opens a single port to a single approved IP address, so only trusted locations can connect. Sources and descriptions are hidden.' },
    { image: '03-snapshots.webp', title: 'Snapshots and backups', text: 'The list of 26 snapshots taken of the server volumes, with their size, status and the date they were created. Names and IDs are hidden.' }
  ],

  // ---- Tech & setup ----------------------------------------------
  how: 'Everything is set up and looked after by me: the EC2 instance, the load balancer, the security groups, the snapshots and the S3 and Glacier storage. Monitoring through the load balancer shows traffic and server health, so problems can be seen early.',
  stack: ['AWS EC2', 'Load balancer', 'Security groups', 'S3 / Glacier'],

  // ---- Results ---------------------------------------------------
  stats: [
    { value: '31', label: 'Inbound rules, each for a specific IP' },
    { value: '26', label: 'Snapshots kept as backups' },
    { value: '2', label: 'Storage types: S3 and Glacier' }
  ],
  result: 'The client\'s website stays online behind a monitored load balancer, only approved IP addresses can reach the protected ports, and the company\'s data is stored in the right place at the right cost.',

  // ---- Images (file names inside images/projects/aws-hosting/) -----
  images: {
    cover: 'cover.webp',
    screenshots: []
  }

});
