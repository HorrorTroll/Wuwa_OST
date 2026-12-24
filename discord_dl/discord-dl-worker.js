// Only files listed here can be requested, so nobody else can use your bot token.
const FILES = {
  "Saving_Light_Original_Game_Soundtrack_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582738328472649858/Saving_Light_Original_Game_Soundtrack_-_Single.zip",
  "The_Stream_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1585277363921490092/-_Single.zip",
  "Waking_of_a_WorldOriginal_Game_Soundtrack_-_EP.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582738328984490024/Waking_of_a_WorldOriginal_Game_Soundtrack_-_EP.zip",
  "Thaw_of_Eons_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582738891205775400/Thaw_of_Eons_-_Single.zip",
  "Thawing_Fates_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582738891968880792/Thawing_Fates_-_Single.zip",
  "Thawing_Fates_EP_-_EP.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582738892539301938/Thawing_Fates_EP_-_EP.zip",
  "By_Moons_Grace_feat._Dash_Sound__HJLL_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582739490726748350/By_Moons_Grace_feat._Dash_Sound__HJLL_-_Single.zip",
  "To_the_New_World.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582739491372662855/To_the_New_World.zip",
  "Heavy_is_the_Desire_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582739492257796126/-_Single.zip",
  "An_Unfinished_Song_-_EP.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582740282925908128/An_Unfinished_Song_-_EP.zip",
  "Into_the_Depths.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582740283626627082/Into_the_Depths.zip",
  "Never_Let_It_Go_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582740284263899217/Never_Let_It_Go_-_Single.zip",
  "To_the_Shores_End_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582740284712812544/To_the_Shores_End_-_Single.zip",
  "A_Million_Possibilities_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582778562006482974/A_Million_Possibilities_-_Single.zip",
  "Daydream_Lullaby.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582778562560139375/Daydream_Lullaby.zip",
  "Ego.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582778562925301872/Ego.zip",
  "Stars_Intertwined_Music_Collection_Vol._1.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582778937149366383/Stars_Intertwined_Music_Collection_Vol._1.zip",
  "A_Fairy_Tale_Remastered_2025_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582780904563277844/A_Fairy_Tale_Remastered_2025_-_Single.zip",
  "Dancing_Through_Fantasies_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582780905209069608/Dancing_Through_Fantasies_-_Single.zip",
  "Grand_Feast_Daydream_Original_Game_Soundtrack_-_EP.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582780905817247784/Grand_Feast_Daydream_Original_Game_Soundtrack_-_EP.zip",
  "ONE_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582780910150099004/ONE_-_Single.zip",
  "Daisy_Crown_-_Single_Cover.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582782707799294042/Daisy_Crown_-_Single_Cover.zip",
  "Daisy_Crown_-_Single_Original.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582782708168531978/Daisy_Crown_-_Single_Original.zip",
  "Midnight_Enchantment.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582783021591822581/Midnight_Enchantment.zip",
  "The_King_of_Wayward_SoulsSelf_Proclaimed_But_DestinedOriginal_Game_Soundtrack_-_EP.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582783106656632883/The_King_of_Wayward_SoulsSelf_Proclaimed_But_DestinedOriginal_Game_Soundtrack_-_EP.zip",
  "Duplicitous_TowerOriginal_Game_Soundtrack.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582784489929834567/Duplicitous_TowerOriginal_Game_Soundtrack.zip",
  "Elusive_SeasOriginal_Game_Soundtrack_-_EP.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582784490668036247/Elusive_SeasOriginal_Game_Soundtrack_-_EP.zip",
  "Unending_VersesOriginal_Game_Soundtrack.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582785679245578453/Unending_VersesOriginal_Game_Soundtrack.zip",
  "Breathe_In_Breathe_Out_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1585316107089084618/Breathe_In_Breathe_Out_-_Single.zip",
  "Ciacconas_SongOriginal_Game_Soundtrack.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582787725801558171/Ciacconas_SongOriginal_Game_Soundtrack.zip",
  "EverflowOriginal_Game_Soundtrack_-_EP.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582787726300676181/EverflowOriginal_Game_Soundtrack_-_EP.zip",
  "Everflowing_with_You_Original_Game_Soundtrack_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582787727617695797/Everflowing_with_You_Original_Game_Soundtrack_-_Single.zip",
  "Eversinging_SongOriginal_Game_Soundtrack.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582787728020607159/Eversinging_SongOriginal_Game_Soundtrack.zip",
  "Lulala_LululalaOriginal_Game_Soundtrack_-_EP.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582787728477651085/Lulala_LululalaOriginal_Game_Soundtrack_-_EP.zip",
  "Melodic_Verses_Original_Game_Soundtrack.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582789296778248502/Melodic_Verses_Original_Game_Soundtrack.zip",
  "Off_WorkOriginal_Game_Soundtrack_-_EP.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582789297227043088/Off_WorkOriginal_Game_Soundtrack_-_EP.zip",
  "Against_the_TideOriginal_Game_Soundtrack_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582790785181687898/Against_the_TideOriginal_Game_Soundtrack_-_Single.zip",
  "Resonance_Gravity_Stage__-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1585321091549896725/Resonance_Gravity_Stage__-_Single.zip",
  "An_Untitled_Long_PoemOriginal_Game_Soundtrack.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582790785512906954/An_Untitled_Long_PoemOriginal_Game_Soundtrack.zip",
  "Glory_in_Revelry_Original_Game_Soundtrack.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582791458690433094/Glory_in_Revelry_Original_Game_Soundtrack.zip",
  "Running_For_Your_Life_Original_Game_Soundtrack_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582791459269120181/Running_For_Your_Life_Original_Game_Soundtrack_-_Single.zip",
  "Summertime_Polaroid_feat._Wuthering_Waves_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582791459801661650/Summertime_Polaroid_feat._Wuthering_Waves_-_Single.zip",
  "Hold_On_For_Victory_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1585321091092586526/Hold_On_For_Victory_-_Single.zip",
  "Dreams_of_the_DeepOriginal_Game_Soundtrack.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582792911211200622/Dreams_of_the_DeepOriginal_Game_Soundtrack.zip",
  "Requiem_of_the_BeyondOriginal_Game_Soundtrack_-_EP.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582792911659995167/Requiem_of_the_BeyondOriginal_Game_Soundtrack_-_EP.zip",
  "To_the_FinaleOriginal_Game_Soundtrack_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582792912016769157/To_the_FinaleOriginal_Game_Soundtrack_-_Single.zip",
  "When_You_Were_Dear_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1585560445534601296/When_You_Were_Dear_-_Single.zip",
  "Endless_Pulse_Original_Game_Soundtrack_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582798281661227068/Endless_Pulse_Original_Game_Soundtrack_-_Single.zip",
  "She_Who_Defies_All_MeasuresOriginal_Game_Soundtrack.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582798282080526447/She_Who_Defies_All_MeasuresOriginal_Game_Soundtrack.zip",
  "Sun_Chasers_PathOriginal_Game_Soundtrack.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582798542030897223/Sun_Chasers_PathOriginal_Game_Soundtrack.zip",
  "Theres_No_Moonlight_This_NightOriginal_Game_Soundtrack_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582798542895059094/Theres_No_Moonlight_This_NightOriginal_Game_Soundtrack_-_Single.zip",
  "Eclipse_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1585577070849822790/Eclipse_-_Single.zip",
  "Aphelion_Galbrenas_LullabyOriginal_Game_Soundtrack_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582800474292359168/Aphelion_Galbrenas_LullabyOriginal_Game_Soundtrack_-_Single.zip",
  "Beautiful_TomorrowOriginal_Game_Soundtrack_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582800474963312640/Beautiful_TomorrowOriginal_Game_Soundtrack_-_Single.zip",
  "Dawn_BreaksOriginal_Game_Soundtrack.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582800790710649063/Dawn_BreaksOriginal_Game_Soundtrack.zip",
  "Stars_Intertwined_Music_Selection_Vol.2Original_Game_Soundtrack.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582800884323196949/Stars_Intertwined_Music_Selection_Vol.2Original_Game_Soundtrack.zip",
  "Traveler_over_the_MountainsOriginal_Game_Soundtrack.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582800957593624646/Traveler_over_the_MountainsOriginal_Game_Soundtrack.zip",
  "Where_the_Blade_Never_SleepsOriginal_Game_Soundtrack_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582800958067310634/Where_the_Blade_Never_SleepsOriginal_Game_Soundtrack_-_Single.zip",
  "Katadori__Shape_of_Fate_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1585584827040530514/Katadori__Shape_of_Fate_-_Single.zip",
  "Dawn_over_the_RuinsOriginal_Game_Soundtrack.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582802038872608960/Dawn_over_the_RuinsOriginal_Game_Soundtrack.zip",
  "Slashing_Bloom_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582802169894150254/Slashing_Bloom_-_Single.zip",
  "Slashing_BloomOriginal_Game_Soundtrack_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582802170326286468/Slashing_BloomOriginal_Game_Soundtrack_-_Single.zip",
  "Unveil_feat._Nenne_-_Single.zip":
    "https://cdn.discordapp.com/attachments/1582737386885095456/1582802170733006899/Unveil_feat._Nenne_-_Single.zip",
};

const cache = new Map();

export default {
  async fetch(request, env) {
    const name = new URL(request.url).pathname.slice(1);
    if (!Object.hasOwn(FILES, name)) return new Response("Not found", { status: 404 });

    let hit = cache.get(name);
    if (!hit || hit.expires - Date.now() < 3600_000) {
      const response = await fetch("https://discord.com/api/v10/attachments/refresh-urls", {
        method: "POST",
        headers: {
          Authorization: `Bot ${env.DISCORD_BOT_TOKEN}`,
          "Content-Type": "application/json",
          "User-Agent": "DiscordBot (https://github.com, 1.0)",
        },
        body: JSON.stringify({ attachment_urls: [FILES[name]] }),
      });
      if (!response.ok) return new Response(`Discord error ${response.status}`, { status: 502 });

      const url = (await response.json()).refreshed_urls?.[0]?.refreshed;
      if (!url) return new Response("Discord returned no link", { status: 502 });

      const expires = parseInt(new URL(url).searchParams.get("ex"), 16) * 1000;
      hit = { url, expires };
      cache.set(name, hit);
    }
    return Response.redirect(hit.url, 302);
  },
};
