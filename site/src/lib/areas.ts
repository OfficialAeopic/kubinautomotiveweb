/**
 * Service area pages. The live site names Bryan, College Station, campus-area
 * drivers and the Brazos Valley. Nothing here states a drive time, a pickup
 * or shuttle service, or a customer count: none of those are confirmed.
 */
export type Area = {
  slug: string;
  name: string;
  kicker: string;
  headline: string;
  intro: string[];
  getting: { title: string; body: string };
  who: { title: string; body: string }[];
  note: string;
};

export const AREAS: Area[] = [
  {
    slug: "bryan",
    name: "Bryan",
    kicker: "Home",
    headline: "Bryan is not our market. It is our address.",
    intro: [
      "Frankie and Emma Kubin opened the doors on South College Avenue in 1978. The shop has not moved. Same address, same family, three generations in.",
      "We are a Bryan business, not a franchise. When you bring your car to us, you are working with a family that lives here and sees you again at the grocery store.",
    ],
    getting: {
      title: "Getting here from around Bryan",
      body: "We are at 3515 S College Ave, on the stretch of South College that runs between Bryan and College Station. There is parking in front of the shop, and walk-ins are welcome.",
    },
    who: [
      { title: "Families who have been coming for decades", body: "Customers who first brought their vehicles here decades ago now bring their children's vehicles." },
      { title: "Local businesses", body: "We work on fleet and business vehicles. Call us, tell us what you run and what it is used for." },
      { title: "Anyone who wants a straight answer", body: "We tell you what is actually wrong. If a repair is not necessary, we will tell you that too." },
    ],
    note: "Word of mouth has always been our best advertisement.",
  },
  {
    slug: "college-station",
    name: "College Station",
    kicker: "Next door",
    headline: "College Station drivers: we are just up College Avenue.",
    intro: [
      "South College Avenue is the road that runs from Bryan down toward Northgate and the university campus. Our shop sits on it, at 3515 S College Ave in Bryan.",
      "We have serviced vehicles for students, families, faculty and staff for as long as we have been open. Three generations of Kubins have watched university students become parents, and those parents bring their kids' cars in now.",
    ],
    getting: {
      title: "Getting here from College Station",
      body: "Head north on College Avenue toward Bryan. We are on South College Avenue, with parking in front of the shop. Call ahead if you want to plan your visit, or walk in.",
    },
    who: [
      { title: "Students", body: "If your car starts acting up, write down what you noticed and when it happens. Call us and describe it. We will explain what it could mean in plain words." },
      { title: "Parents of students", body: "If you are a parent of a student, you are welcome to call us and describe what the car is doing." },
      { title: "Faculty, staff and families", body: "If you just need your car fixed right, this is your shop." },
    ],
    note: "Family owned in Aggieland since 1978.",
  },
];

export function getArea(slug: string) {
  return AREAS.find((a) => a.slug === slug);
}
