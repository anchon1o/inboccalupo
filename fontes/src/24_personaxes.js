/* ===== Trazos propios de cada personaxe: tocado, peiteado, rostro e accesorios ===== */
(function(){const B=VX.BY,miss=[];
/* p('id id', {hat:[tipo,cor,cor2,extra], pelo, peite, barba, tz, adorno, gafas, colar, gola, …}) */
const p=(ids,o)=>ids.split(' ').forEach(id=>{const F=B[id];if(!F){miss.push(id);return}F.p=Object.assign({},F.p);const{hat,pelo,barba,tz,...r}=o;if(hat===0)delete F.p.hat;else if(hat)F.p.hat=Object.assign({t:hat[0],c:hat[1]||(F.p.hat||{}).c},hat[2]?{c2:hat[2]}:{},hat[3]||{});if(pelo)F.hair=Object.assign({},F.hair,typeof pelo==='string'?{s:pelo}:pelo);if(barba)F.beard=Object.assign({c:(F.hair||{}).c},F.beard,{s:barba});if(tz)F.tz=Object.assign({},F.tz,tz);Object.assign(F,JSON.parse(JSON.stringify(r)))});
const AR='#e2bc5c',fl=(c,x=.4,y=-.34,r=.15,px=-.26,py=-.3)=>({t:'flor',c,x,y,r,px,py});
/* perrucas empoadas: pelo claro pero cara nova; coleta con lazo */
p('fiordiligi dorabella figaro_contessa',{tz:{vello:0},colar:1});p('ferrando guglielmo figaro_conte',{tz:{vello:0},peite:'coleta'});p('despinaD',{tz:{vello:.4},gafas:1});
p('figaro_figaro figaro_bartolo barbiere_almaviva barbiere_bartolo uberto alfonso ottavio dulcamara pasquale_ernesto',{peite:'coleta'});
p('barbiere_bartolo figaro_bartolo pasquale_pasquale alfonso verbena_hilarion dulcamara boheme_colline werther_bailli',{gafas:1});p('hoffmann_villano1',{gafas:'#7a3aa0'});p('todsunden_padre butterfly_sharpless',{gafas:'#3a3a3a'});
/* cofias de criadas e burguesas */
p('despina serpina figaro_susanna fledermaus_adele traviata_annina falstaff_quickly sonnambula_teresa',{hat:['cofia','#ffffff','#7a9ac8']});p('serpina fledermaus_adele',{hat:['cofia','#ffffff','#c0392b']});p('pagliacci_nedda1',{hat:['cofia','#ffffff','#e8708a'],adorno:[fl('#e8708a')]});
/* Tosca */
p('tosca-1',{tz:{forma:'corazon'}});p('scarpia-1 scarpia-2',{tz:{forma:'longa',vello:.8,cella:.05}});p('spoletta-1 spoletta-2',{tz:{forma:'longa'}});p('angelotti',{tz:{forma:'longa',vello:.5}});p('mario-1 mario-2',{pelo:'rizado',tz:{forma:'cadrada'}});
/* bufa e campesiñas */
p('adina',{adorno:[fl('#e8485a')]});p('giannetta campesina',{pelo:'mono',peite:'trenzas'});p('nemorino',{tz:{peca:1}});p('zerlina',{adorno:[{t:'flores'}],hat:0});
/* España */
p('carmen1',{hat:0,adorno:[fl('#d0202e',.42,-.3,.19,-.2,-.26)],earrings:AR,tz:{lunar:1,beizo:1.25},lips:'#c01c34'});p('carmen4',{hat:['mantilla','#141018','#b87a3a'],adorno:[fl('#d0202e',.4,-.28,.17,.02,-.42)],earrings:AR,tz:{lunar:1,beizo:1.25},lips:'#c01c34'});
p('frasquita',{adorno:[fl('#f0c040'),{t:'peineta'}],earrings:AR});p('mercedes cigarrera',{adorno:[fl('#f6f0e6'),{t:'peineta',c:'#c88a3a'}],earrings:AR});p('micaela',{pelo:'mono',peite:'trenzas',lazoP:'#4a7ac0'});
p('escamillo',{hat:['montera','#1a1418'],peite:'coleta',tz:{forma:'cadrada'}});p('barbiere_figaro',{hat:['montera','#8a1a24'],peite:'coleta'});p('barbiere_rosina',{hat:0,adorno:[{t:'peineta'},fl('#c0392b')],earrings:AR,tz:{lunar:1}});
p('barbiere_basilio barbiere_almaviva1',{hat:['ala','#141418','#3a3a44',{lev:1}]});p('barbiere_basilio',{tz:{forma:'longa'}});
p('luisafernanda_vidal',{hat:['ala','#1a1418','#6a4a2a']});p('luisafernanda_luisa',{hat:0,adorno:[fl('#d0303a')],earrings:AR});p('luisafernanda_carolina',{hat:0,adorno:[{t:'perlas'},fl('#fff0f4')],colar:1});
p('verbena_susana verbena_casta',{adorno:[fl('#d0202e',.02,-.68,.17,.02,-.6)],earrings:AR,peite:'liso'});p('verbena_susana',{tz:{lunar:1}});
p('giovanni',{hat:['ala','#141418','#7a1a2a',{pl:'#f4ece0',lev:1}],tz:{forma:'longa'}});p('leporello',{hat:['boina','#4a3a2a']});p('zuniga trovatore_ferrandoT fanciulla_rance rigoletto_sparafucile',{tz:{cic:1}});
/* Turandot */
p('turandot_turandot',{hat:['fenix','#7a1220'],peite:'liso',earrings:AR,tz:{forma:'corazon',beizo:1.1},lips:'#c0162e'});p('turandot_ping',{hat:['mandarin','#1a1418','#2a8a5a']});p('turandot_pang',{hat:['mandarin','#1a1418','#8a2a8a']});p('turandot_pong',{hat:['mandarin','#1a1418','#2a5aa8']});p('turandot_calaf',{hat:['turbante','#7a4a2a','',{pl:'#d8c8a8'}],barba:'sin afeitar'});p('turandot_liu',{pelo:'mono',peite:'trenzas',lazoP:'#c0392b'});
/* Xapón */
p('butterfly_ciocio',{hat:0,peite:'liso',adorno:[{t:'kanzashi',c:'#e86a8a',x:.42,y:-.36,px:-.18,py:-.34}],lips:'#c0243a',tz:{forma:'oval'}});p('butterfly_suzuki',{peite:'liso',adorno:[{t:'kanzashi',c:'#7a9ad0',x:.42,y:-.36,px:-.18,py:-.34}]});p('butterfly_goro',{gafas:'#3a3a3a'});
/* Janáček */
p('jenufa_jenufa',{peite:'trenzas',lazoP:'#e8c050',tz:{cic:0}});p('jenufa_laca',{tz:{forma:'cadrada'}});
/* Verona e Renacemento */
p('romeo_juliette',{hat:0,adorno:[{t:'perlas'},fl('#f0c0cc',.4,-.36,.11)],colar:1});p('romeo_mercutio',{hat:['boina','#7a2a1a','',{pl:'#e2bc5c'}]});p('romeo_stephano',{hat:['boina','#3a7a5a','',{pl:'#f4ece0'}]});p('romeo_tybalt',{tz:{forma:'longa',cic:1}});
p('falstaff_falstaff',{hat:['boina','#7a2a1a','',{pl:'#e2bc5c'}]});p('falstaff_alice',{adorno:[{t:'perlas'}],colar:1});p('falstaff_ford',{gola:'#fffaf0'});p('falstaff_nannetta',{hat:0,adorno:[{t:'flores'}]});
p('rigoletto_rigoletto',{hat:['bufon','#c0392b','#3a8a3a'],tz:{forma:'cadrada',vello:.6}});p('rigoletto_duca',{hat:['boina','#7a1a3a','',{pl:'#f4ece0'}],gola:'#fffaf0'});p('rigoletto_sparafucile',{hat:['ala','#1a1a1e','#5a1a1a',{lev:1}]});p('rigoletto_monterone',{gola:'#f0eadc'});p('rigoletto_maddalena',{adorno:[fl('#d0202e')],earrings:AR});
p('schicchi_schicchi',{hat:['boina','#a04a1a']});p('schicchi_rinuccio',{hat:['boina','#2a5a8a']});p('schicchi_lauretta',{hat:0,adorno:[{t:'flores'}]});
p('boccanegra_simon1',{hat:['corno','#b01e2a',AR]});p('boccanegra_gabriele',{hat:['boina','#7a1a2a','',{pl:'#f4ece0'}]});p('boccanegra_amelia',{colar:1});
p('doncarlo_carlo doncarlo_rodrigo',{gola:'#fffaf0'});p('doncarlo_filippo',{hat:['coroa',AR],gola:'#fffaf0',tz:{vello:.9}});p('doncarlo_elisabetta doncarlo_eboli',{gola:'#fffaf0'});p('doncarlo_eboli',{adorno:[{t:'perlas'}],antifaz:0,tz:{lunar:1}});p('doncarlo_rodrigo',{hat:['boina','#2a1a1a','',{pl:'#c0392b'}]});
/* Bosque, templo e lenda */
p('flauta_tamino',{hat:0});p('flauta_papageno',{hat:0,pelo:{s:'desaliñado',c:'#5a8a2a'},adorno:[{t:'crista'}],tz:{peca:1}});p('flauta_regina',{hat:['coroa','#c8d4f0'],xoia:'#7a9af0',tz:{forma:'longa'}});p('flauta_sarastro',{hat:['diadema',AR],xoia:'#f0a020'});p('flauta_monostatos',{hat:['turbante','#5a1a5a','',{pl:AR}]});p('flauta_pamina',{hat:0,adorno:[{t:'flores',c:['#d8b8f0','#fff4ee','#b88ad8']}]});
p('ferrandoA',{hat:['turbante',AR,'',{pl:'#f4ece0'}]});p('guglielmoA',{hat:['turbante','#c0392b','',{pl:'#f4ece0'}]});
p('norma_norma norma_oroveso norma_adalgisa orfeo_orfeo thais_nicias',{coroa:'follas'});p('norma_pollione',{hat:['helmo','#c9a14a','#8a5a1a',{pl:'#c0202e'}]});p('orfeo_euridice',{hat:0,adorno:[{t:'flores'}]});p('orfeo_apollo',{xoia:'#fff0a0'});p('orfeo_musica',{hat:['diadema',AR]});
p('pelleas_melisande',{adorno:[{t:'perlas'}],hat:0});p('pelleas_arkel',{hat:['coroa','#c8b070']});p('pelleas_genevieve',{hat:['veo','#d8dce4']});
/* Exipto e Babilonia */
p('aida_aida',{hat:['diadema','#c9a14a'],coroa:'lisa',adorno:[{t:'contas'}],earrings:AR,colar:'#2f8a9a'});p('aida_amneris',{hat:['nemes',AR,'#1f7a8a'],earrings:AR,colar:AR,lips:'#a01c34'});p('aida_radames',{hat:['nemes',AR,'#2a4a8a']});p('aida_re',{hat:['nemes','#2a4a8a',AR]});p('aida_amonasro',{adorno:[{t:'pluma',c:'#f4ece0',x:.3,y:-.5,px:-.2,py:-.52,s:.9}],earrings:AR});
p('nabucco_nabucco',{hat:['coroa',AR]});p('nabucco_zaccaria',{hat:['turbante','#f4eee0','',{pl:AR}]});p('nabucco_abigaille',{hat:['coroa','#c9a14a'],earrings:AR});p('nabucco_fenena',{coroa:'lisa',adorno:[{t:'contas'}],earrings:AR});p('thais_thais',{adorno:[{t:'contas'}],earrings:AR,colar:'#2f8a9a',lips:'#c0243a'});p('thais_thais1',{hat:['veo','#f6f2ea']});
/* Escocia, Castela, Inglaterra */
p('lucia_lucia',{adorno:[fl('#f0e0ec',.4,-.34,.12)]});p('lucia_edgardo',{hat:['boina','#2a4a3a','',{pl:'#b8a888'}]});p('trovatore_azucena',{earrings:AR,tz:{vello:.9}});p('trovatore_manrico',{tz:{forma:'cadrada'}});p('trovatore_leonora',{colar:1});
p('puritani_arturoP',{hat:['ala','#3a1a20',AR,{pl:'#f4ece0',lev:1}]});p('puritani_riccardoP puritani_giorgio',{hat:['ala','#1a1a1e','#c8c0a8']});p('puritani_elvira',{hat:['veo','#ffffff'],adorno:[{t:'flores',c:['#ffffff','#fff0f4','#f0e0ec']}]});
p('pirata_gualtiero',{earrings:AR,tz:{cic:1}});p('pagliacci_beppe',{hat:['bicornio','#1a1418',AR]});p('ballo_riccardo1',{antifaz:'#1a1a22'});p('ballo_ulrica',{earrings:AR});p('ballo_oscar',{hat:['boina','#c0392b','',{pl:'#f4ece0'}]});
/* París, Viena, Rusia */
p('boheme_musetta',{hat:['ala','#1a1418','#c0162e',{pl:'#c0162e',lev:1}],tz:{lunar:1},earrings:1});p('boheme_mimi',{adorno:[fl('#e8a8b8',.42,-.3,.11)]});p('boheme_marcello',{hat:['boina','#2a3a5a']});p('boheme_schaunard',{hat:['boina','#5a2a2a']});
p('traviata_violetta',{hat:0,adorno:[{t:'perlas'},fl('#fffaf4',.42,-.32,.17)],colar:1,earrings:1});p('traviata_flora',{adorno:[{t:'pluma',c:'#f4ece0',x:.24,y:-.6,px:-.2,py:-.6,s:.7}],colar:1});
p('fledermaus_rosalinde1',{antifaz:'#1a1a3a',adorno:[{t:'pluma',c:'#e2bc5c',x:.3,y:-.56,px:-.24,py:-.56,s:.9}],colar:1});p('fledermaus_adele1',{adorno:[fl('#e86a8a')],colar:1,earrings:1});p('fledermaus_falke',{antifaz:'#2a1a3a'});p('fledermaus_orlofsky',{hat:['turbante','#2a6a4a','',{pl:'#f4ece0'}]});
p('onegin_tatiana',{peite:'trenzas',pelo:'mono'});p('onegin_tatiana1',{colar:1,earrings:1});p('onegin_olga',{adorno:[fl('#f6d0dc')]});p('onegin_gremin',{tz:{vello:1}});
p('cenerentola_angelina1',{colar:1,earrings:1});p('cenerentola_clorinda',{adorno:[{t:'pluma',c:'#fff0f4',x:.24,y:-.6,px:-.2,py:-.6,s:.8}],earrings:1,tz:{lunar:1}});p('cenerentola_tisbe',{adorno:[{t:'pluma',c:'#c0392b',x:.24,y:-.6,px:-.2,py:-.6,s:.8}],earrings:1});p('cenerentola_dandini',{hat:['coroa',AR]});p('cenerentola_alidoro',{hat:['boina','#4a3a5a']});
/* Fausto, montaña, oeste */
p('faust_marguerite',{pelo:'mono',peite:'trenzas',lazoP:'#3a5a8a'});p('faust_mephisto',{hat:['boina','#a0101e','',{pl:'#1a1014'}],tz:{forma:'longa',cella:.05}});p('faust_faust1',{hat:['boina','#1a2a4a','',{pl:'#f4ece0'}]});
p('fille_tonio',{hat:['ala','#3a5a2a','#c0392b',{pl:'#f4ece0'}]});p('fille_marquise',{colar:1,earrings:1,adorno:[{t:'pluma',c:'#c8a8d8',x:.24,y:-.6,px:-.2,py:-.6,s:.8}]});p('sonnambula_amina',{hat:0,adorno:[{t:'flores'}]});p('sonnambula_elvino',{hat:['ala','#5a4a2a','#3a6a8a',{pl:'#f4ece0'}]});p('sonnambula_lisa',{peite:'trenzas'});
p('fanciulla_johnson fanciulla_minero',{hat:['ala','#6a4a2e','#2a1a14']});p('fanciulla_rance',{hat:['ala','#1a1a22','#c9a14a']});p('todsunden_irmans todsunden_padre',{hat:['ala','#4a3a2a','#1a1418']});p('todsunden_anna1',{hat:['cofia','#1a1a22','#e2bc5c']});p('todsunden_anna2',{adorno:[{t:'pluma',c:'#c0162e',x:.3,y:-.5,px:-.2,py:-.52,s:.8}],colar:1});
/* Sicilia, Chipre, Wetzlar, Hoffmann */
p('cavalleria_lola',{adorno:[fl('#f6f0e6')],earrings:AR});p('otello_otello',{earrings:AR,tz:{forma:'cadrada'}});p('otello_desdemona',{hat:0,adorno:[{t:'perlas'}],colar:1});p('otello_iago',{tz:{forma:'longa'}});p('otello_cassio',{hat:['boina','#2a4a8a','',{pl:'#f4ece0'}]});
p('werther_charlotte',{adorno:[fl('#f0a8b8',.42,-.3,.11)]});p('werther_sophie',{pelo:'mono',peite:'trenzas',lazoP:'#e88a3a',tz:{peca:1}});
p('hoffmann_nicklausse',{coroa:'follas'});p('hoffmann_villano3',{hat:['boina','#3a0a1a','',{pl:'#c0202e'}]});p('hoffmann_amadas',{colar:1,earrings:1});p('hoffmann_amadas1',{tz:{forma:'redonda',ollo:1.22}});p('hoffmann_amadas3',{colar:AR,tz:{lunar:1},lips:'#a0162a'});p('hoffmann_villano2',{tz:{forma:'longa',vello:.8}});
/* Walküre, Cartago, Ceilán */
p('valquiria_brunilda',{hat:['helmo','#c8d0dc',AR,{as:'#ffffff'}],peite:'trenzas',tz:{forma:'cadrada'}});p('valquiria_brunilda1',{peite:'trenzas',tz:{forma:'cadrada'}});p('valquiria_waltraute',{hat:['helmo','#a8b4c4',AR,{as:'#e4dcf0'}],peite:'trenzas'});
p('valquiria_wotan',{hat:['helmo','#3c4c6a',AR,{as:'#d8c080'}],parche:1,tz:{forma:'longa',vello:.9}});p('valquiria_hunding',{hat:['helmo','#5a5460','#8a6a3a'],tz:{cic:1,forma:'cadrada'}});p('valquiria_fricka',{hat:['diadema',AR],colar:AR,earrings:AR,tz:{forma:'longa'}});p('valquiria_siglinde',{peite:'trenzas',lazoP:'#7a9a5a'});p('valquiria_siegmund',{tz:{cic:0}});
p('dido_dido',{hat:['diadema',AR],colar:AR,earrings:AR,xoia:'#2f8a9a'});p('dido_dido1',{colar:AR,earrings:AR});p('dido_eneas',{hat:['helmo','#c9a14a','#8a5a1a',{pl:'#c0202e'}]});p('dido_belinda',{adorno:[{t:'flores'}],earrings:1});p('dido_feiticeira',{coroa:'follas',tz:{forma:'longa',vello:.9}});p('dido_bruxa',{tz:{lunar:1,vello:.6}});p('dido_marineiro',{earrings:AR});p('dido_espirito',{tz:{vello:0},hat:['helmo','#e2bc5c','#f4ece0',{as:'#ffffff'}]});
p('perlas_nadir',{hat:['turbante','#2a7a6a','',{pl:'#f4ece0'}],earrings:AR});p('perlas_zurga',{hat:['turbante','#a83a2a','',{pl:AR}],earrings:AR});p('perlas_leila',{hat:['veo','#fffaf0'],adorno:[{t:'contas'}],earrings:AR,colar:'#fffaf0',xoia:'#f0a8c0'});p('perlas_nourabad',{hat:['turbante','#e08a2a','',{pl:AR}],tz:{forma:'longa',vello:1}});p('perlas_pescador',{hat:['turbante','#f0e4cc','',{pl:'#f0e4cc'}],earrings:AR});
for(const[i,o,q]of[['butterfly_ciocio','#a81e34','flores'],['butterfly_suzuki','#e2bc5c',0]])if(B[i]&&B[i].p.robe){B[i].p.robe=Object.assign({},B[i].p.robe,{obi:o});if(q)B[i].p.robe.pat=q}
for(const[i,a,b]of[['aida_radames','#f6f0e0','#e2bc5c'],['norma_pollione','#a01a22','#e2bc5c'],['dido_eneas','#a02434','#e2bc5c']])if(B[i]){B[i].p.saia=a;B[i].p.saia2=b;B[i].p.legs={t:'nu',c:B[i].skin}}
if(miss.length)console.error('personaxes: '+miss.join(' '))})();
