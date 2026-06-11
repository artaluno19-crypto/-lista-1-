let quantidadesDeUnidadesProduzidas
let custoDeUmlote
let custuDeFabricaçãoPorunidades 

quantidadesDeUnidadesProduzidas = prompt (" informe a quantidade de unidades produzidas ")
custuDeFabricaçãoPorunidades = prompt ("informe o custo de fabricação") 

quantidadesDeUnidadesProduzidas = parseFloat (quantidadesDeUnidadesProduzidas)
custuDeFabricaçãoPorunidades = parseFloat (custuDeFabricaçãoPorunidades)

custoDeUmlote = custuDeFabricaçãoPorunidades + quantidadesDeUnidadesProduzidas
alert = ("o custo de um lote sera de:" + custuDeFabricaçãoPorunidades "quantidades De Unidades Produzidas")