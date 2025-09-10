import{D as o,l as c,c as u,a as l,i as _,b as e,B as n}from"./button.component-ATDJ9XFn.js";import"./index-Cun1SEai.js";import"./iframe-D-oRxLrq.js";const g={"card/card.twig":`{%
  set classes = [
    'card',
    variant and variant == 'side' ? 'card-' ~ variant,
    variant and variant == 'responsive' ? 'lg:card-side',
    border ? 'card-' ~ border,
    size ? 'card-' ~ size,
    image_full ? 'image-full',
  ]
%}

{% set attributes = attributes.addClass(classes) %}

{%
  set body_classes = [
    'card-body',
    centered ? 'items-center text-center',
  ]
%}

{% set body_attributes = create_attribute() %}
{% set body_attributes = body_attributes.addClass(body_classes) %}

{%
  set figure_classes = [
    centered ? 'px-10',
    centered and image_bottom ? 'pb-10',
    centered and not image_bottom ? 'pt-10',
  ]
%}

{% set figure_attributes = create_attribute() %}
{% set figure_attributes = figure_attributes.addClass(figure_classes) %}

{% set heading_level = heading_level|default(2) %}
{% set tag_name = 'div' %}

{% if url is not empty %}
  {% set tag_name = 'a' %}
  {% set attributes = attributes.setAttribute('href', url) %}
{% endif %}

<{{ tag_name }} {{ attributes }}>
  {% if image and not image_bottom %}
    <figure {{ figure_attributes }}>
    {% if centered %}
      {{ image|add_class('rounded-xl') }}
    {% else %}
      {{ image }}
    {% endif %}
    </figure>
  {% endif %}
  {% if title or text or actions %}
  <div {{ body_attributes }}>
    {% if actions and actions_top %}
    <div class="card-actions justify-end">
      {{ actions }}
    </div>
    {% endif %}
    {% if title %}
    <h{{ heading_level }} class="card-title">{{ title }}</h{{ heading_level }}>
    {% endif %}
    {% if text %}
    <div>{{ text }}</div>
    {% endif %}
    {% if actions and not actions_top %}
    <div class="card-actions justify-end">
      {{ actions }}
    </div>
    {% endif %}
  </div>
  {% endif %}
  {% if image and image_bottom %}
    <figure {{ figure_attributes }}>
    {% if centered %}
      {{ image|add_class('rounded-xl') }}
    {% else %}
      {{ image }}
    {% endif %}
    </figure>
  {% endif %}
</{{ tag_name }}>
`,"components/card/card.twig":`{%
  set classes = [
    'card',
    variant and variant == 'side' ? 'card-' ~ variant,
    variant and variant == 'responsive' ? 'lg:card-side',
    border ? 'card-' ~ border,
    size ? 'card-' ~ size,
    image_full ? 'image-full',
  ]
%}

{% set attributes = attributes.addClass(classes) %}

{%
  set body_classes = [
    'card-body',
    centered ? 'items-center text-center',
  ]
%}

{% set body_attributes = create_attribute() %}
{% set body_attributes = body_attributes.addClass(body_classes) %}

{%
  set figure_classes = [
    centered ? 'px-10',
    centered and image_bottom ? 'pb-10',
    centered and not image_bottom ? 'pt-10',
  ]
%}

{% set figure_attributes = create_attribute() %}
{% set figure_attributes = figure_attributes.addClass(figure_classes) %}

{% set heading_level = heading_level|default(2) %}
{% set tag_name = 'div' %}

{% if url is not empty %}
  {% set tag_name = 'a' %}
  {% set attributes = attributes.setAttribute('href', url) %}
{% endif %}

<{{ tag_name }} {{ attributes }}>
  {% if image and not image_bottom %}
    <figure {{ figure_attributes }}>
    {% if centered %}
      {{ image|add_class('rounded-xl') }}
    {% else %}
      {{ image }}
    {% endif %}
    </figure>
  {% endif %}
  {% if title or text or actions %}
  <div {{ body_attributes }}>
    {% if actions and actions_top %}
    <div class="card-actions justify-end">
      {{ actions }}
    </div>
    {% endif %}
    {% if title %}
    <h{{ heading_level }} class="card-title">{{ title }}</h{{ heading_level }}>
    {% endif %}
    {% if text %}
    <div>{{ text }}</div>
    {% endif %}
    {% if actions and not actions_top %}
    <div class="card-actions justify-end">
      {{ actions }}
    </div>
    {% endif %}
  </div>
  {% endif %}
  {% if image and image_bottom %}
    <figure {{ figure_attributes }}>
    {% if centered %}
      {{ image|add_class('rounded-xl') }}
    {% else %}
      {{ image }}
    {% endif %}
    </figure>
  {% endif %}
</{{ tag_name }}>
`,"cta/cta.twig":`{%
  set classes = [
    'cta',
    variant and variant != 'default' ? 'cta-' ~ variant,
    centered ? 'cta-centered',
  ]
%}

{% set attributes = attributes.addClass(classes) %}

{% set heading_level = heading_level|default(1) %}

<div {{ attributes }}>
  <h{{ heading_level }} class="cta-title">{{ title }}</h{{ heading_level }}>
  <p class="cta-text">{{ text }}</p>
  <div class="cta-buttons">
    {{ buttons }}
  </div>
</div>
`,"components/cta/cta.twig":`{%
  set classes = [
    'cta',
    variant and variant != 'default' ? 'cta-' ~ variant,
    centered ? 'cta-centered',
  ]
%}

{% set attributes = attributes.addClass(classes) %}

{% set heading_level = heading_level|default(1) %}

<div {{ attributes }}>
  <h{{ heading_level }} class="cta-title">{{ title }}</h{{ heading_level }}>
  <p class="cta-text">{{ text }}</p>
  <div class="cta-buttons">
    {{ buttons }}
  </div>
</div>
`,"@ui_suite_daisyui_starterkit/card/card.twig":`{%
  set classes = [
    'card',
    variant and variant == 'side' ? 'card-' ~ variant,
    variant and variant == 'responsive' ? 'lg:card-side',
    border ? 'card-' ~ border,
    size ? 'card-' ~ size,
    image_full ? 'image-full',
  ]
%}

{% set attributes = attributes.addClass(classes) %}

{%
  set body_classes = [
    'card-body',
    centered ? 'items-center text-center',
  ]
%}

{% set body_attributes = create_attribute() %}
{% set body_attributes = body_attributes.addClass(body_classes) %}

{%
  set figure_classes = [
    centered ? 'px-10',
    centered and image_bottom ? 'pb-10',
    centered and not image_bottom ? 'pt-10',
  ]
%}

{% set figure_attributes = create_attribute() %}
{% set figure_attributes = figure_attributes.addClass(figure_classes) %}

{% set heading_level = heading_level|default(2) %}
{% set tag_name = 'div' %}

{% if url is not empty %}
  {% set tag_name = 'a' %}
  {% set attributes = attributes.setAttribute('href', url) %}
{% endif %}

<{{ tag_name }} {{ attributes }}>
  {% if image and not image_bottom %}
    <figure {{ figure_attributes }}>
    {% if centered %}
      {{ image|add_class('rounded-xl') }}
    {% else %}
      {{ image }}
    {% endif %}
    </figure>
  {% endif %}
  {% if title or text or actions %}
  <div {{ body_attributes }}>
    {% if actions and actions_top %}
    <div class="card-actions justify-end">
      {{ actions }}
    </div>
    {% endif %}
    {% if title %}
    <h{{ heading_level }} class="card-title">{{ title }}</h{{ heading_level }}>
    {% endif %}
    {% if text %}
    <div>{{ text }}</div>
    {% endif %}
    {% if actions and not actions_top %}
    <div class="card-actions justify-end">
      {{ actions }}
    </div>
    {% endif %}
  </div>
  {% endif %}
  {% if image and image_bottom %}
    <figure {{ figure_attributes }}>
    {% if centered %}
      {{ image|add_class('rounded-xl') }}
    {% else %}
      {{ image }}
    {% endif %}
    </figure>
  {% endif %}
</{{ tag_name }}>
`,"@ui_suite_daisyui_starterkit/components/card/card.twig":`{%
  set classes = [
    'card',
    variant and variant == 'side' ? 'card-' ~ variant,
    variant and variant == 'responsive' ? 'lg:card-side',
    border ? 'card-' ~ border,
    size ? 'card-' ~ size,
    image_full ? 'image-full',
  ]
%}

{% set attributes = attributes.addClass(classes) %}

{%
  set body_classes = [
    'card-body',
    centered ? 'items-center text-center',
  ]
%}

{% set body_attributes = create_attribute() %}
{% set body_attributes = body_attributes.addClass(body_classes) %}

{%
  set figure_classes = [
    centered ? 'px-10',
    centered and image_bottom ? 'pb-10',
    centered and not image_bottom ? 'pt-10',
  ]
%}

{% set figure_attributes = create_attribute() %}
{% set figure_attributes = figure_attributes.addClass(figure_classes) %}

{% set heading_level = heading_level|default(2) %}
{% set tag_name = 'div' %}

{% if url is not empty %}
  {% set tag_name = 'a' %}
  {% set attributes = attributes.setAttribute('href', url) %}
{% endif %}

<{{ tag_name }} {{ attributes }}>
  {% if image and not image_bottom %}
    <figure {{ figure_attributes }}>
    {% if centered %}
      {{ image|add_class('rounded-xl') }}
    {% else %}
      {{ image }}
    {% endif %}
    </figure>
  {% endif %}
  {% if title or text or actions %}
  <div {{ body_attributes }}>
    {% if actions and actions_top %}
    <div class="card-actions justify-end">
      {{ actions }}
    </div>
    {% endif %}
    {% if title %}
    <h{{ heading_level }} class="card-title">{{ title }}</h{{ heading_level }}>
    {% endif %}
    {% if text %}
    <div>{{ text }}</div>
    {% endif %}
    {% if actions and not actions_top %}
    <div class="card-actions justify-end">
      {{ actions }}
    </div>
    {% endif %}
  </div>
  {% endif %}
  {% if image and image_bottom %}
    <figure {{ figure_attributes }}>
    {% if centered %}
      {{ image|add_class('rounded-xl') }}
    {% else %}
      {{ image }}
    {% endif %}
    </figure>
  {% endif %}
</{{ tag_name }}>
`,"@ui_suite_daisyui_starterkit/cta/cta.twig":`{%
  set classes = [
    'cta',
    variant and variant != 'default' ? 'cta-' ~ variant,
    centered ? 'cta-centered',
  ]
%}

{% set attributes = attributes.addClass(classes) %}

{% set heading_level = heading_level|default(1) %}

<div {{ attributes }}>
  <h{{ heading_level }} class="cta-title">{{ title }}</h{{ heading_level }}>
  <p class="cta-text">{{ text }}</p>
  <div class="cta-buttons">
    {{ buttons }}
  </div>
</div>
`,"@ui_suite_daisyui_starterkit/components/cta/cta.twig":`{%
  set classes = [
    'cta',
    variant and variant != 'default' ? 'cta-' ~ variant,
    centered ? 'cta-centered',
  ]
%}

{% set attributes = attributes.addClass(classes) %}

{% set heading_level = heading_level|default(1) %}

<div {{ attributes }}>
  <h{{ heading_level }} class="cta-title">{{ title }}</h{{ heading_level }}>
  <p class="cta-text">{{ text }}</p>
  <div class="cta-buttons">
    {{ buttons }}
  </div>
</div>
`,"/home/cw/projects/ui_patterns_contrib/web/themes/custom/ui_suite_daisyui/starterkits/ui_suite_daisyui_starterkit/components/card/card.twig":`{%
  set classes = [
    'card',
    variant and variant == 'side' ? 'card-' ~ variant,
    variant and variant == 'responsive' ? 'lg:card-side',
    border ? 'card-' ~ border,
    size ? 'card-' ~ size,
    image_full ? 'image-full',
  ]
%}

{% set attributes = attributes.addClass(classes) %}

{%
  set body_classes = [
    'card-body',
    centered ? 'items-center text-center',
  ]
%}

{% set body_attributes = create_attribute() %}
{% set body_attributes = body_attributes.addClass(body_classes) %}

{%
  set figure_classes = [
    centered ? 'px-10',
    centered and image_bottom ? 'pb-10',
    centered and not image_bottom ? 'pt-10',
  ]
%}

{% set figure_attributes = create_attribute() %}
{% set figure_attributes = figure_attributes.addClass(figure_classes) %}

{% set heading_level = heading_level|default(2) %}
{% set tag_name = 'div' %}

{% if url is not empty %}
  {% set tag_name = 'a' %}
  {% set attributes = attributes.setAttribute('href', url) %}
{% endif %}

<{{ tag_name }} {{ attributes }}>
  {% if image and not image_bottom %}
    <figure {{ figure_attributes }}>
    {% if centered %}
      {{ image|add_class('rounded-xl') }}
    {% else %}
      {{ image }}
    {% endif %}
    </figure>
  {% endif %}
  {% if title or text or actions %}
  <div {{ body_attributes }}>
    {% if actions and actions_top %}
    <div class="card-actions justify-end">
      {{ actions }}
    </div>
    {% endif %}
    {% if title %}
    <h{{ heading_level }} class="card-title">{{ title }}</h{{ heading_level }}>
    {% endif %}
    {% if text %}
    <div>{{ text }}</div>
    {% endif %}
    {% if actions and not actions_top %}
    <div class="card-actions justify-end">
      {{ actions }}
    </div>
    {% endif %}
  </div>
  {% endif %}
  {% if image and image_bottom %}
    <figure {{ figure_attributes }}>
    {% if centered %}
      {{ image|add_class('rounded-xl') }}
    {% else %}
      {{ image }}
    {% endif %}
    </figure>
  {% endif %}
</{{ tag_name }}>
`,"/home/cw/projects/ui_patterns_contrib/web/themes/custom/ui_suite_daisyui/starterkits/ui_suite_daisyui_starterkit/components/cta/cta.twig":`{%
  set classes = [
    'cta',
    variant and variant != 'default' ? 'cta-' ~ variant,
    centered ? 'cta-centered',
  ]
%}

{% set attributes = attributes.addClass(classes) %}

{% set heading_level = heading_level|default(1) %}

<div {{ attributes }}>
  <h{{ heading_level }} class="cta-title">{{ title }}</h{{ heading_level }}>
  <p class="cta-text">{{ text }}</p>
  <div class="cta-buttons">
    {{ buttons }}
  </div>
</div>
`},b={ui_suite_daisyui_starterkit:["/home/cw/projects/ui_patterns_contrib/web/themes/custom/ui_suite_daisyui/starterkits/ui_suite_daisyui_starterkit/components"]},m=u(g,b),r=c.createSynchronousEnvironment(m);l(r);_(r);class f{constructor(a){this.items=a}[Symbol.iterator](){let a=0;const d=this.items;return{next(){return a<d.length?{value:d[a++],done:!1}:{done:!0}}}}toString(){return this.items.join(`
`)}}function p(t={}){return t.attributes&&t.attributes.class&&(Array.isArray(t.attributes.class)||(t.attributes.class=[t.attributes.class])),t.attributes=new o(Object.entries(t.attributes??{})),Object.keys(t).forEach(a=>{Array.isArray(t[a])&&(t[a]=new f(t[a])),typeof t[a]=="function"&&(t[a]=t[a]())}),r.render("/home/cw/projects/ui_patterns_contrib/web/themes/custom/ui_suite_daisyui/starterkits/ui_suite_daisyui_starterkit/components/cta/cta.twig",t)}class i extends Array{toString(){return this.join("")}}const w={component:p,argTypes:{componentMetadata:{table:{disable:!0}},defaultAttributes:{table:{disable:!0}},variant:{control:"select",options:["default","primary","secondary"]},heading_level:{title:"Heading level",type:"integer",enum:[1,2,3,4,5,6],"meta:enum":{1:"h1 (Default)",2:"h2",3:"h3",4:"h4",5:"h5",6:"h6"},control:"radio",options:[1,2,3,4,5,6]},centered:{title:"Centered?",description:"It is possible to center a CTA section.",type:"boolean"}},args:{defaultAttributes:[["data-component-id","ui_suite_daisyui_starterkit:cta"]],componentMetadata:{path:"components/cta",machineName:"/home/cw/projects/ui_patterns_contrib/web/themes/custom/ui_suite_daisyui/starterkits/ui_suite_daisyui_starterkit/components/cta/cta.component.yml",status:"stable",name:"CTA",group:"CTA Section"},variant:"default",heading_level:6,centered:!1,title:"fugiat nisi",text:"eu voluptate pariatur labore",buttons:"cupidatat non"}},s={args:{defaultAttributes:[["data-component-id","ui_suite_daisyui_starterkit:cta"]],componentMetadata:{path:"components/cta",machineName:"/home/cw/projects/ui_patterns_contrib/web/themes/custom/ui_suite_daisyui/starterkits/ui_suite_daisyui_starterkit/components/cta/cta.component.yml",status:"stable",name:"CTA",group:"CTA Section"},variant:"default",heading_level:6,centered:!1,title:"fugiat nisi",text:"eu voluptate pariatur labore",buttons:"cupidatat non"},play:async({canvasElement:t})=>{Drupal.attachBehaviors(t,window.drupalSettings)}},x={args:{...s.args,variant:"secondary",title:"Boost your productivity. Start using our app today.",text:"Incididunt sint fugiat pariatur cupidatat consectetur sit cillum anim id veniam aliqua proident excepteur commodo do ea.",buttons:new i(e.component({...n.args,label:"Get started"}),e.component({...n.args,icon:{pack_id:"hero_outline_24",icon_id:"arrow-small-right",settings:{size:20,stroke_width:2}},icon_position:"right",ghost:!0,attributes:{class:"text-secondary-content hover:text-base-content"},label:"Learn more"}))},play:async({canvasElement:t})=>{Drupal.attachBehaviors(t,window.drupalSettings)}},C={args:{...s.args,variant:"primary",title:"Boost your productivity. Start using our app today.",text:"Incididunt sint fugiat pariatur cupidatat consectetur sit cillum anim id veniam aliqua proident excepteur commodo do ea.",buttons:new i(e.component({...n.args,label:"Get started"}),e.component({...n.args,icon:{pack_id:"hero_outline_24",icon_id:"arrow-small-right",settings:{size:20,stroke_width:2}},icon_position:"right",ghost:!0,attributes:{class:"text-primary-content hover:text-base-content"},label:"Learn more"}))},play:async({canvasElement:t})=>{Drupal.attachBehaviors(t,window.drupalSettings)}},k={args:{...s.args,variant:"default",title:"Boost your productivity. Start using our app today.",text:"Incididunt sint fugiat pariatur cupidatat consectetur sit cillum anim id veniam aliqua proident excepteur commodo do ea.",buttons:new i(e.component({...n.args,label:"Get started"}),e.component({...n.args,icon:{pack_id:"hero_outline_24",icon_id:"arrow-small-right",settings:{size:20,stroke_width:2}},icon_position:"right",ghost:!0,label:"Learn more"}))},play:async({canvasElement:t})=>{Drupal.attachBehaviors(t,window.drupalSettings)}},S={args:{...s.args,variant:"secondary",centered:!0,title:"Boost your productivity. Start using our app today.",text:"Incididunt sint fugiat pariatur cupidatat consectetur sit cillum anim id veniam aliqua proident excepteur commodo do ea.",buttons:new i(e.component({...n.args,label:"Get started"}),e.component({...n.args,icon:{pack_id:"hero_outline_24",icon_id:"arrow-small-right",settings:{size:20,stroke_width:2}},icon_position:"right",ghost:!0,attributes:{class:"text-secondary-content hover:text-base-content"},label:"Learn more"}))},play:async({canvasElement:t})=>{Drupal.attachBehaviors(t,window.drupalSettings)}},A={args:{...s.args,variant:"primary",centered:!0,title:"Boost your productivity. Start using our app today.",text:"Incididunt sint fugiat pariatur cupidatat consectetur sit cillum anim id veniam aliqua proident excepteur commodo do ea.",buttons:new i(e.component({...n.args,label:"Get started"}),e.component({...n.args,icon:{pack_id:"hero_outline_24",icon_id:"arrow-small-right",settings:{size:20,stroke_width:2}},icon_position:"right",ghost:!0,attributes:{class:"text-primary-content hover:text-base-content"},label:"Learn more"}))},play:async({canvasElement:t})=>{Drupal.attachBehaviors(t,window.drupalSettings)}},j={args:{...s.args,variant:"default",centered:!0,title:"Boost your productivity. Start using our app today.",text:"Incididunt sint fugiat pariatur cupidatat consectetur sit cillum anim id veniam aliqua proident excepteur commodo do ea.",buttons:new i(e.component({...n.args,label:"Get started"}),e.component({...n.args,icon:{pack_id:"hero_outline_24",icon_id:"arrow-small-right",settings:{size:20,stroke_width:2}},icon_position:"right",ghost:!0,label:"Learn more"}))},play:async({canvasElement:t})=>{Drupal.attachBehaviors(t,window.drupalSettings)}};export{s as Basic,j as Centered,A as Centered_primary,S as Centered_secondary,k as Default,C as Default_primary,x as Default_secondary,w as default};
