let DistaciaPecorrida // Entrada - input
let CombustivelEmLitros // Entrada - input
let ConsumoMedio // Saída - output

DistaciaPecorrida = prompt("Informe a distancia a se percorrida em km")

CombustivelEmLitros = prompt("informe a quantidade gasta de em litross")

DistaciaPecorrida = parseFloat(DistaciaPecorrida)
CombustivelEmLitros = parseFloat(CombustivelEmLitros)


ConsumoMedio = DistaciaPecorrida / CombustivelEmLitros

alert("o consumo medio do veiculo é: " + ConsumoMedio + " litros")