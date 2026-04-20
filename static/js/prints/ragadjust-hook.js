// based on Nathan Ford's Ragadjust 
// https://github.com/nathanford/ragadjust
// "Use it however you like. I'll add a GPL I think as soon as I can." licence


class ragadjust extends Paged.Handler {
	constructor(chunker, polisher, caller) {
		super(chunker, polisher, caller);
	}
	beforeParsed(content) {

	ragadjust('h1,h2,h3,h4,h5,h6', 'prepositions');

	function ragadjust(s, method) {
		
		console.log("ragadjuste les éléments", s, "sur les", method)

	if (content.querySelectorAll) {
	
		var eles = content.querySelectorAll(s),
				elescount = eles.length,
				
				// EN 
				// preps = /(\s|^|>)((aboard|about|above|across|after|against|along|amid|among|anti|around|before|behind|below|beneath|beside|besides|between|beyond|concerning|considering|despite|down|during|except|excepting|excluding|following|from|inside|into|like|minus|near|onto|opposite|outside|over|past|plus|regarding|round|save|since|than|that|this|through|toward|towards|under|underneath|unlike|until|upon|versus|with|within|without)\s)+/gi,
				
				// FR
				preps = /(\s|^|>)(((un|une|le|la|les|du|de|des|au|aux|ce|ces|cet|cette|me|te|se|mes|tes|ses|mon|ton|ma|ta|son|sa|notre|votre|leur|nos|vos|leurs|je|tu|il|elle|on|nous|vous|ils|elles|mais|où|et|donc|or|ni|car|ou|a|à|y|en|de|sur|par|après|avant|avec|chez|contre|dans|depuis|derrière|dès|durant|entre|hormis|jusqu'à|jusque|loin|malgré|moyennant|outre|parmi|pour|près|sans|selon|sous|suivant|touchant|très|vers)(\s))+)/gi,

				smallwords = /(\s|^)(([a-zA-Z-_(]{1,2}('|’)*[a-zA-Z-_,;]{0,1}?\s)+)/gi, // words with 3 or less characters
				
				dashes = /([-–—])\s/gi,
				
				emphasis = /(<(strong|em|b|i)>)(([^\s]+\s*){2,3})?(<\/(strong|em|b|i)>)/gi;

		
		while (elescount-- > 0) {


			var ele = eles[elescount],
					elehtml = ele.innerHTML;
					
			if (method == 'prepositions' || method == 'all') 
			
				// replace prepositions (greater than 3 characters)
				elehtml = elehtml.replace(preps, function(contents, p1, p2) {
				        return p1 + p2.replace(/\s/gi, '&#160;');
				    });
			
			if (method == 'small-words' || method == 'all') 
				
				// replace small words
				elehtml = elehtml.replace(smallwords, function(contents, p1, p2) {
		        return p1 + p2.replace(/\s/g, '&#160;');
		    });
		    
		  if (method == 'dashes' || method == 'all') 
		  	
		  	// replace small words
		  	elehtml = elehtml.replace(dashes, function(contents) {
		        return contents.replace(/\s/g, '&#160;');
		    }); 
			
			if (method == 'emphasis' || method == 'all') 
			
				// emphasized text
				elehtml = elehtml.replace(emphasis, function(contents, p1, p2, p3, p4, p5) {
				        return p1 + p3.replace(/\s/gi, '&#160;') + p5;
				    });
			
			ele.innerHTML = elehtml;
			
		}
	
	}
	
};
	}
}

Paged.registerHandlers(ragadjust);
