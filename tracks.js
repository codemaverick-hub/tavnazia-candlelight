// Albums for studio.html. Pick one from the "Album" menu on the page.
// Local files (optional): tracks/<album>/<NN Title>.mp3. Each song plays its MP3 when the file is there, else streams from Suno.
// Order = the order the songs were made (track 1 first). Side A = take 1, Side B = take 2.
window.ALBUMS = {
  "Tavnazian Candlelight (Side A)": [
    "01 Candles in the Safehold.mp3",
    "02 Snow on the Breakaway Bridge.mp3",
    "03 Letters to a Fallen City.mp3",
    "04 Misareaux Tide.mp3",
    "05 The Cardinal's Study.mp3",
    "06 Twenty Years of Night.mp3",
    "07 Bread and Warm Milk.mp3",
    "08 Lufaise Meadow Memory.mp3",
    "09 The Girl Who Doesn't Age.mp3",
    "10 Lights Over the Ruins.mp3",
  ],
  "Tavnazian Candlelight (Side B)": [
    "01 Candles in the Safehold.mp3",
    "02 Snow on the Breakaway Bridge.mp3",
    "03 Letters to a Fallen City.mp3",
    "04 Misareaux Tide.mp3",
    "05 The Cardinal's Study.mp3",
    "06 Twenty Years of Night.mp3",
    "07 Bread and Warm Milk.mp3",
    "08 Lufaise Meadow Memory.mp3",
    "09 The Girl Who Doesn't Age.mp3",
    "10 Lights Over the Ruins.mp3",
  ],
  "Tavnazian Dawn Choir (Side A)": [
    "01 Altar of the Dawn.mp3",
    "02 Hymn for the Survivors.mp3",
    "03 Oculus of Stars.mp3",
    "04 Sealion's Den at Low Tide.mp3",
    "05 The Star of Tavnazia.mp3",
    "06 Chains of Promise.mp3",
    "07 Snowfall Vespers.mp3",
    "08 Bells of the Lost Cathedral.mp3",
    "09 Lullaby of the Safehold.mp3",
    "10 First Light on the Cliffs.mp3",
  ],
  "Tavnazian Dawn Choir (Side B)": [
    "01 Altar of the Dawn.mp3",
    "02 Hymn for the Survivors.mp3",
    "03 Oculus of Stars.mp3",
    "04 Sealion's Den at Low Tide.mp3",
    "05 The Star of Tavnazia.mp3",
    "06 Chains of Promise.mp3",
    "07 Snowfall Vespers.mp3",
    "08 Bells of the Lost Cathedral.mp3",
    "09 Lullaby of the Safehold.mp3",
    "10 First Light on the Cliffs.mp3",
  ],
};

window.TRACKS = [];

// Suno song ids, same order as ALBUMS (track 01 first). With no local MP3s, studio.html streams these
// through Suno's embedded player (works for signed-out visitors too). sec = length, used to auto-advance.
window.SUNO = {
  "Tavnazian Candlelight (Side A)": [
    { title: "Candles in the Safehold", id: "f2fb18ff-e0e2-41e5-afd0-c45efd2619b7", sec: 189 },
    { title: "Snow on the Breakaway Bridge", id: "3ee1a907-891c-4802-a0c7-89a57bbb5a8a", sec: 156 },
    { title: "Letters to a Fallen City", id: "d419895f-89d6-40d4-9cd9-f44b4e0af78a", sec: 178 },
    { title: "Misareaux Tide", id: "4ac20168-5676-4096-ad01-3fd68d9729c1", sec: 205 },
    { title: "The Cardinal's Study", id: "c2159937-e61b-4950-9d7b-f6444f229ea9", sec: 149 },
    { title: "Twenty Years of Night", id: "37987697-7a8d-417d-ad82-5cd68505b5b3", sec: 104 },
    { title: "Bread and Warm Milk", id: "f540062e-f989-4c55-90d2-efeb04c29673", sec: 168 },
    { title: "Lufaise Meadow Memory", id: "05afb54a-50e9-450a-bb88-19129bc6ee47", sec: 205 },
    { title: "The Girl Who Doesn't Age", id: "3753a1a5-3a33-4ccd-b2ac-8fedd9db10e7", sec: 151 },
    { title: "Lights Over the Ruins", id: "61e72d2e-4cce-48c2-9f9a-bffc4db27a8a", sec: 230 },
  ],
  "Tavnazian Candlelight (Side B)": [
    { title: "Candles in the Safehold", id: "cfbfb4ec-3e0b-4b61-ad4d-70122a4f27ca", sec: 197 },
    { title: "Snow on the Breakaway Bridge", id: "49d543cd-8e2a-4d74-ab54-dde4c8014fac", sec: 174 },
    { title: "Letters to a Fallen City", id: "e5166bff-782c-4d2f-8054-b26f9d81871b", sec: 192 },
    { title: "Misareaux Tide", id: "e9fad493-2daa-4180-86df-61561ebbc4a7", sec: 207 },
    { title: "The Cardinal's Study", id: "fc0bf26e-bc7f-4e1e-be20-2d14abaf3a3f", sec: 179 },
    { title: "Twenty Years of Night", id: "5f578fae-4478-46fa-970d-e81f4d337471", sec: 184 },
    { title: "Bread and Warm Milk", id: "fe888cd0-9e9e-4532-a7f7-db03bf1811dd", sec: 195 },
    { title: "Lufaise Meadow Memory", id: "a4eee912-b51e-4559-bc61-629d6f8c538f", sec: 202 },
    { title: "The Girl Who Doesn't Age", id: "8b0e6102-6d3a-4951-9e85-6cf6e220a5bd", sec: 194 },
    { title: "Lights Over the Ruins", id: "261d1b40-8324-403e-a8d1-e8d8b839fe54", sec: 200 },
  ],
  "Tavnazian Dawn Choir (Side A)": [
    { title: "Altar of the Dawn", id: "b5ae7e36-065f-4154-883e-464fcd2250e9", sec: 189 },
    { title: "Hymn for the Survivors", id: "e24e2f03-c53e-4cc4-85c6-6699c5970a3e", sec: 175 },
    { title: "Oculus of Stars", id: "6f92208d-c545-4742-b3cd-9612b0e04727", sec: 175 },
    { title: "Sealion's Den at Low Tide", id: "d15f9d4e-37d1-40cc-aece-9f8274f0031d", sec: 208 },
    { title: "The Star of Tavnazia", id: "21b051f3-c35e-4f15-b27e-b91c4eb3fb8b", sec: 216 },
    { title: "Chains of Promise", id: "80f8de3e-c2a8-4c90-9b9a-7ea8f2552d4e", sec: 183 },
    { title: "Snowfall Vespers", id: "ae76a8ba-7f22-41be-b2ae-fa4b614cdd07", sec: 208 },
    { title: "Bells of the Lost Cathedral", id: "ab799d81-503e-4ab7-81cc-715bd5d08e0a", sec: 168 },
    { title: "Lullaby of the Safehold", id: "1bf3764d-0634-49c1-8bb7-fe65e547e1eb", sec: 189 },
    { title: "First Light on the Cliffs", id: "1675cbd1-8423-47cf-9541-3163f0192626", sec: 210 },
  ],
  "Tavnazian Dawn Choir (Side B)": [
    { title: "Altar of the Dawn", id: "820eb608-5cd0-46e5-bab6-b8e9d35e8feb", sec: 199 },
    { title: "Hymn for the Survivors", id: "792d6242-02ab-4636-a382-accb8a978fc4", sec: 164 },
    { title: "Oculus of Stars", id: "80397a09-717e-4c99-8d1c-c71140ce2a5d", sec: 220 },
    { title: "Sealion's Den at Low Tide", id: "d002af61-5d1e-4932-ba54-f8002ba4182c", sec: 219 },
    { title: "The Star of Tavnazia", id: "a5b85afc-ec8d-44df-86a6-8387e045bba6", sec: 210 },
    { title: "Chains of Promise", id: "6dc2284c-5692-4ee7-a429-24f5226c0ada", sec: 190 },
    { title: "Snowfall Vespers", id: "90706396-b6be-4f6e-aa1f-198a91c63956", sec: 184 },
    { title: "Bells of the Lost Cathedral", id: "060c87d6-3eee-4893-b4ab-a51879c90945", sec: 203 },
    { title: "Lullaby of the Safehold", id: "b8f46ba0-86cb-405d-91f1-73fa98407fcb", sec: 194 },
    { title: "First Light on the Cliffs", id: "637dff26-c379-4ee1-afee-eb67b0761611", sec: 208 },
  ],
};

// Private Suno playlists, one per album ("Album on Suno" link).
window.SUNO_PLAYLISTS = {
  "Tavnazian Candlelight (Side A)": "5f3ac2fc-2966-413e-aeed-0a47bb94de69",
  "Tavnazian Candlelight (Side B)": "66f7fe1d-4487-4648-a28a-49e560d7ef09",
  "Tavnazian Dawn Choir (Side A)": "ff18914f-f226-4540-b9d9-dc4359a696ee",
  "Tavnazian Dawn Choir (Side B)": "92e0bf5c-daa8-4d0d-b841-4a6e556e5755",
};
