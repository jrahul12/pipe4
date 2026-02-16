import { Pipe, PipeTransform } from '@angular/core';
import { Iplayer } from '../model/data';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {


  transform(
    value: Iplayer[],
    searchText: string,
    field: string
  ): Iplayer[] {

    if (!value) return [];

    if (!searchText) return value;

    searchText = searchText.toLowerCase();

    return value.filter(p => {

      if (field === 'name') {
        return p.name.toLowerCase().includes(searchText);

      } else if (field === 'country') {
        return p.country.toLowerCase().includes(searchText);

      } else if (field === 'role') {
        return p.role.toLowerCase().includes(searchText);

      } else if (field === 'matches') {
        return p.matches.toString().includes(searchText);

      } else if (field === 'runs') {
        return p.runs.toString().includes(searchText);

      } else if (field === 'hundreds') {
        return p.hundreds.toString().includes(searchText);

      } else {
        return (
          p.name.toLowerCase().includes(searchText) ||
          p.country.toLowerCase().includes(searchText) ||
          p.role.toLowerCase().includes(searchText) ||
          p.matches.toString().includes(searchText) ||
          p.runs.toString().includes(searchText) ||
          p.hundreds.toString().includes(searchText)
        );
      }

    });
  }

}
