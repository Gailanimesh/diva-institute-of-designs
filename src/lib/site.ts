import type { StaticImageData } from "next/image";

import classroomWide from "@/photos/classroom-wide.jpg";
import classroomDesks from "@/photos/classroom-desks.jpg";
import classroomTall from "@/photos/classroom-tall.jpg";
import convocationGroup from "@/photos/convocation-group.jpg";
import convocation1 from "@/photos/convocation-1.jpg";
import convocation2 from "@/photos/convocation-2.jpg";
import convocation3 from "@/photos/convocation-3.jpg";
import convocation4 from "@/photos/convocation-4.jpg";
import convocationTrio from "@/photos/convocation-trio.jpg";
import batch2025 from "@/photos/batch-2025.jpg";
import building from "@/photos/building.jpg";
import studentsGroup from "@/photos/students-group.jpg";
import sign from "@/photos/sign.jpg";
import stairs from "@/photos/stairs.jpg";
import christmas from "@/photos/christmas.jpg";
import vishu from "@/photos/vishu.jpg";
import vishuSelfie from "@/photos/vishu-selfie.jpg";
import gift from "@/photos/gift.jpg";
import selfieGroup from "@/photos/selfie-group.jpg";
import award from "@/photos/award.jpg";
import awardStage from "@/photos/award-stage.jpg";

/* Contact details. Change them here and the whole site follows. */
export const site = {
  name: "DIVA Institute of Designs",
  place: "Kodakara, Thrissur",
  address: [
    "Opp. Family Health Centre",
    "Vellikulangara Road, Kodakara",
    "Thrissur, Kerala 680684",
  ],
  phones: [
    { display: "97473 98855", tel: "+919747398855" },
    { display: "95268 61196", tel: "+919526861196" },
    { display: "98471 92777", tel: "+919847192777" },
  ],
  whatsapp: {
    display: "95268 61196",
    link: "https://wa.me/919526861196?text=" +
      encodeURIComponent("Hello DIVA, I would like to know about your courses."),
  },
  email: "preema.animesh@gmail.com",
  facebook: "https://www.facebook.com/DIVAINSTITUTEOFDESIGNS",
  mapEmbed:
    "https://www.google.com/maps?q=Family+Health+Centre,+Kodakara,+Kerala+680684&z=16&output=embed",
  mapLink:
    "https://www.google.com/maps/search/?api=1&query=Family+Health+Centre+Kodakara+Kerala+680684",
};

export type Album = "Classroom" | "Convocation" | "Celebrations" | "The institute";

export type Photo = {
  src: StaticImageData;
  alt: string;
  caption: string;
  album: Album;
};

export const albums: Album[] = [
  "Classroom",
  "Convocation",
  "Celebrations",
  "The institute",
];

export const photos: Photo[] = [
  {
    src: classroomDesks,
    alt: "Students writing in notebooks at wooden desks in the DIVA classroom",
    caption: "A full class, notebooks open",
    album: "Classroom",
  },
  {
    src: convocationGroup,
    alt: "Graduating students in caps and gowns holding certificates under the DIVA sign",
    caption: "Convocation, March 2026",
    album: "Convocation",
  },
  {
    src: convocation1,
    alt: "A student in a graduation gown receiving her certificate",
    caption: "Certificates are handed over in cap and gown",
    album: "Convocation",
  },
  {
    src: vishu,
    alt: "Students in Kerala sarees beside a Vishu kani arrangement at the institute",
    caption: "Vishu at the institute",
    album: "Celebrations",
  },
  {
    src: building,
    alt: "The DIVA Institute of Designs signboard on the first floor of the building",
    caption: "Look for the sign on Vellikulangara Road",
    album: "The institute",
  },
  {
    src: classroomTall,
    alt: "View from the back of the classroom during a lesson",
    caption: "From the back bench",
    album: "Classroom",
  },
  {
    src: convocation2,
    alt: "Two women in graduation gowns holding a certificate",
    caption: "Convocation, March 2026",
    album: "Convocation",
  },
  {
    src: christmas,
    alt: "A large group of students in red and Santa hats celebrating Christmas",
    caption: "Christmas, everyone in red",
    album: "Celebrations",
  },
  {
    src: award,
    alt: "Receiving a trophy and certificate on stage at an award ceremony",
    caption: "An award received on stage",
    album: "The institute",
  },
  {
    src: studentsGroup,
    alt: "Students and teachers gathered for a group photo in the classroom",
    caption: "One batch, one photo",
    album: "Classroom",
  },
  {
    src: convocation3,
    alt: "A student in a blue saree and gown receiving her certificate",
    caption: "Convocation, March 2026",
    album: "Convocation",
  },
  {
    src: sign,
    alt: "The round purple DIVA sign mounted on a green wall",
    caption: "The sign on the green wall",
    album: "The institute",
  },
  {
    src: gift,
    alt: "Students holding a wrapped gift together under the DIVA sign",
    caption: "A gift from the batch",
    album: "Celebrations",
  },
  {
    src: batch2025,
    alt: "A graduating batch seated with certificates",
    caption: "The 2025 batch with their certificates",
    album: "Convocation",
  },
  {
    src: stairs,
    alt: "A red-carpeted staircase leading up to the institute",
    caption: "The red stairs up to class",
    album: "The institute",
  },
  {
    src: vishuSelfie,
    alt: "Students in Kerala sarees taking a selfie",
    caption: "Vishu morning selfie",
    album: "Celebrations",
  },
  {
    src: convocation4,
    alt: "A student receiving her certificate under the DIVA sign",
    caption: "Convocation, March 2026",
    album: "Convocation",
  },
  {
    src: selfieGroup,
    alt: "A group of students smiling for a selfie in the classroom",
    caption: "Between two lessons",
    album: "Classroom",
  },
  {
    src: convocationTrio,
    alt: "Three women in graduation gowns standing together",
    caption: "Convocation, March 2026",
    album: "Convocation",
  },
  {
    src: awardStage,
    alt: "On stage at an award ceremony",
    caption: "On stage at the award ceremony",
    album: "The institute",
  },
];

export const heroPhoto = classroomWide;
