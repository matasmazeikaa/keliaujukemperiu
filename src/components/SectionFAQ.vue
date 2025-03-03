<template>
	<section class="section-padding container mx-auto py-64 md:py-120">
		<h2 class="text-h4 md:text-h2 mb-8 md:mb-16 text-center">Dažniausiai užduodami klausimai</h2>
		<ExpandableFAQ :items="faqItems" />
	</section>
</template>

<script setup>
import ExpandableFAQ from '~/components/ExpandableFAQ.vue';

defineProps({
	text: {
		type: String,
		default: '',
	},
});

const faqItems = [
	{
		question: 'Kiek kainuoja kemperio nuoma?',
		answer: `<p>Kemperio nuomos kaina priklauso nuo pasirinkto modelio, nuomos trukmės ir sezono. Pavyzdžiui, "Carado CVE600 PRO+" modelio nuoma kainuoja:</p>
    <p>4–7 dienos: 130 € per dieną<br>8–15 dienų: 115 € per dieną<br>16–22 dienos: 110 € per dieną<br>23–39 dienos: 100 € per dieną</p>
    <p><br>Kainos gali skirtis priklausomai nuo sezono:</p>
    <p>Sausio 6 d. – Balandžio 30 d. ir Spalio 1 d. – Gruodžio 20 d.: žemesnės kainos<br>Gegužės 1 d. – Birželio 15 d. ir Rugsėjo 1 d. – Rugsėjo 30 d.: vidutinės kainos<br>Birželio 16 d. – Rugpjūčio 31 d. ir Gruodžio 21 d. – Sausio 4 d.: aukštesnės kainos</p>
    <p>Daugiau informacijos rasite <a target="_blank" rel="noopener noreferrer" href="https://keliaujukemperiu.lt/nuoma/kainorastis">kainoraštyje</a>.</p>`,
	},
	{
		question: 'Kas įskaičiuota į kemperio nuomos kainą?',
		answer: '<p>Nuomos kaina paprastai apima kemperio naudojimą su visa būtina įranga, tokia kaip virtuvės reikmenys, šildymo sistema, kondicionierius ir kt. Taip pat į kainą įtraukti civilinis ir KASKO draudimai su nuomos paslauga, todėl nereikės padengti dalies nuostolių sumos, nukentėjusiems dėl jūsų kaltės. Frančizė (atsakomybės suma) svyruoja nuo 500 iki 800 Eur, priklausomai nuo kemperio.</p>',
	},
	{
		question: 'Kokie yra kemperio eksploatacijos ypatumai?',
		answer: '<p>Kemperiai yra patogūs ir funkcionalūs, tačiau svarbu atkreipti dėmesį į kuro sąnaudas, kurios vidutiniškai siekia apie 10 l/100 km, priklausomai nuo važiavimo būdo ir greičio. Be to, kemperiai turi kondicionierius ir reversinius ventiliatorius su termostatu, užtikrinančius komfortišką temperatūrą viduje. Taip pat yra įrengtos saugos sistemos su tūrio davikliais, apsaugančios nuo galimų įsilaužimų.</p>',
	},
	{
		question: 'Kokios yra kemperių stovėjimo galimybės?',
		answer: '<p>Kemperiai suteikia laisvę keliauti ir stovėti įvairiose vietose. Svarbu atkreipti dėmesį į šalių, kuriose keliaujate, taisykles dėl stovėjimo ir nakvynės vietų. Kai kuriose šalyse yra specialios stovyklavietės su visais patogumais, kitur gali būti leidžiama stovėti ir viešose vietose. Prieš kelionę rekomenduojama pasidomėti konkrečios šalies reikalavimais ir galimybėmis.</p>',
	},
	{
		question: 'Kas atsitinka, jei įvyksta gedimas ar avarija?',
		answer: '<p>Kemperiai turi gamyklines garantijas ir pagalbos kelyje paketus. Sugedus kemperiui, jie prioriteto tvarka skubiai sutvarkomi autorizuotuose servisuose. Pavyzdžiui, nuleidus padangą, paskambinus atvyksta pagalba ir operatyviai sutvarko problemą. Jei remontas užtrunka, nuomos paslaugos teikėjas gali pateikti pakaitinį kemperį, užtikrindamas, kad jūsų kelionė nesutriktų.</p>',
	},
	{
		question: 'Ar kemperiai tinkami keliauti žiemą?',
		answer: '<p>Taip, kemperiai pritaikyti kelionėms žiemą. Jie turi apšiltintus ir šildomus nuotekų bakus, modernias šildymo sistemas, užtikrinančias komfortišką temperatūrą viduje. Taip pat yra reversiniai ventiliatoriai su termostatu, kurie palaiko norimą vidaus temperatūrą. Prieš kelionę žiemą rekomenduojama pasitikrinti visas sistemas ir įsitikinti, kad jos veikia tinkamai.</p>',
	},
];
</script>

<style scoped>
</style>
