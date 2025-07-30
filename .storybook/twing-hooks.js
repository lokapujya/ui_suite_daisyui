import { createSynchronousFunction, createSynchronousFilter } from "twing"

/**
 * Simple test function.
 */
function icon(pack_id, icon_id, settings) {
  return ""
}

function addClass(className) {
  return ""
}

export function initEnvironment(twingEnvironment, config = {}) {
  twingEnvironment.addFilter(createSynchronousFilter('add_class', addClass, [
    { name: 'class' },

  ]));
  twingEnvironment.addFunction(createSynchronousFunction('icon', icon, [
    { name: 'icon_id' },
    { name: 'pack_id', defaultValue: '' },
    { name: 'settings', defaultValue: {} },
  ]));

}